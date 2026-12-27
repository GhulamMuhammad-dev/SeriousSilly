"use client";

/** Last resort when the root layout fails, so it cannot rely on site styles or fonts. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: "15vh 24px",
          background: "#fff3dd",
          color: "#141311",
          font: "18px/1.55 Arial, sans-serif",
        }}
      >
        <title>This page didn’t load | serioussilly</title>
        <h1 style={{ fontSize: 40, lineHeight: 1.1 }}>This page didn’t load</h1>
        <p>Something broke on our side. Try again in a moment.</p>
        <button
          type="button"
          onClick={() => retry()}
          style={{ padding: "14px 25px", border: 0, background: "#ff610d", color: "#141311", font: "bold 18px Arial" }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
