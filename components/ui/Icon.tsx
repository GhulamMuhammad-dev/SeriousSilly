/** Brand kit icons: 48-unit canvas, four-unit strokes, 24 px or larger. */
const PATHS = {
  next: "M7 27L39 20M25 10L39 20L29 35",
  external: "M18 29L39 8M24 8H39V23M16 13H7V40H34V31",
  menu: "M6 13H31M6 24H41M6 35H35",
  close: "M10 12L38 36M10 36L38 12",
  play: "M15 10L38 24L15 38Z",
  pause: "M16 11V37M32 11V37",
  replay: "M8 18A17 17 0 1 1 9 32M8 7V18L19 16",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d={PATHS[name]} />
      {name === "menu" && <circle cx="38" cy="13" r="4" className="fill-tangerine" stroke="none" />}
    </svg>
  );
}
