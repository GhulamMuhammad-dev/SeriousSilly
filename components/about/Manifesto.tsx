import { HopTrail } from "@/components/HopTrail";

/** The ball becomes the full stop of each line in turn. */
export function Manifesto({ lines }: { lines: string[] }) {
  return (
    <HopTrail ballClassName="size-[0.28em]" className="type-display">
      <ul className="space-y-[0.32em]">
        {lines.map((line) => {
          const words = line.replace(/\.$/, "").split(" ");
          const lastWord = words.pop();
          return (
            <li key={line} className="max-w-[22ch]">
              {words.join(" ")}{" "}
              <span className="whitespace-nowrap">
                {lastWord}
                <span className="relative ml-[0.045em] inline-block">
                  .
                  <span data-hop className="absolute bottom-[0.15em] left-0 h-[0.12em] w-full" />
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </HopTrail>
  );
}
