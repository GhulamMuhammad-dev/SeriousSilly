import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Field } from "@/content/types";

export const ogSize = { width: 1200, height: 630 };

/** ImageResponse cannot read CSS variables, so these repeat the brand tokens. */
const palette: Record<Field, { field: string; text: string; echo: [string, string]; ball: string }> = {
  vanilla: { field: "#fff3dd", text: "#141311", echo: ["#141311", "#fff3dd"], ball: "#ff610d" },
  ink: { field: "#141311", text: "#fff3dd", echo: ["#c9b8ff", "#fff3dd"], ball: "#ff610d" },
  tangerine: { field: "#ff610d", text: "#141311", echo: ["#141311", "#ff610d"], ball: "#fff3dd" },
  lilac: { field: "#c9b8ff", text: "#141311", echo: ["#141311", "#c9b8ff"], ball: "#ff610d" },
};

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

/** Poster for social shares: title on the left, the Afterimage motif below. */
export async function posterImage({ title, meta, field }: { title: string; meta: string; field: Field }) {
  const [barlow, mono] = await Promise.all([font("BarlowCondensed-Bold.ttf"), font("DMMono-Regular.ttf")]);
  const { field: background, text, echo, ball } = palette[field];
  const diameter = 250;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background,
          color: text,
        }}
      >
        <div
          style={{
            fontFamily: "Barlow",
            fontSize: title.length > 16 ? 132 : 168,
            lineHeight: 0.95,
            letterSpacing: "-0.018em",
            textTransform: "uppercase",
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          {/* The studio name is always lowercase, even beside uppercase metadata. */}
          <div style={{ fontFamily: "Mono", fontSize: 28 }}>
            {`serioussilly / ${meta.toUpperCase()}`}
          </div>
          <div style={{ display: "flex" }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                style={{
                  width: diameter,
                  height: diameter,
                  marginLeft: i === 0 ? 0 : -198,
                  borderRadius: "50%",
                  background: i === 4 ? ball : echo[i % 2],
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Barlow", data: barlow, weight: 700 },
        { name: "Mono", data: mono, weight: 400 },
      ],
    },
  );
}
