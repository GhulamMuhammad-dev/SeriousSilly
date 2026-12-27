/**
 * Approved 06A artwork, inlined so it can follow the field colour.
 * Do not redraw, recolour the parts separately, or animate the dot.
 */
const SYMBOL =
  "M0 243C0 112 133 8 271 40V189L32 241L314 250C377 252 418 302 418 355C418 449 325 536 222 536C121 536 40 461 36 358L340 355Z";

const LETTERS: [x: number, path: string][] = [
  [0, "M46 12L32 18C30 14 27 12 23 12C16 12 16 17 22 19L31 22C43 25 47 31 47 39C47 51 38 58 23 58C11 58 3 53 0 43L15 39C17 44 20 45 24 45C31 45 32 40 26 38L15 35C5 32 1 27 1 19C1 7 10 0 23 0C35 0 42 4 46 12Z"],
  [50, "M57 33H18C19 44 34 46 40 38L54 46C49 54 40 58 29 58C11 58 0 46 0 29C0 12 12 0 29 0C47 0 59 13 57 33ZM18 22H40C38 11 21 11 18 22Z"],
  [112, "M0 2H17V10Q22 0 36 1V18Q18 17 18 33V56H0Z"],
  [151, "M1 2H19V56H1ZM0 -13a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z"],
  [175, "M0 29C0 -10 60 -10 60 29C60 68 0 68 0 29ZM18 29C18 46 42 46 42 29C42 12 18 12 18 29Z"],
  [239, "M0 2H18V32C18 44 34 44 34 32V2H52V33C52 66 0 66 0 33Z"],
  [294, "M46 12L32 18C30 14 27 12 23 12C16 12 16 17 22 19L31 22C43 25 47 31 47 39C47 51 38 58 23 58C11 58 3 53 0 43L15 39C17 44 20 45 24 45C31 45 32 40 26 38L15 35C5 32 1 27 1 19C1 7 10 0 23 0C35 0 42 4 46 12Z"],
  [343, "M46 12L32 18C30 14 27 12 23 12C16 12 16 17 22 19L31 22C43 25 47 31 47 39C47 51 38 58 23 58C11 58 3 53 0 43L15 39C17 44 20 45 24 45C31 45 32 40 26 38L15 35C5 32 1 27 1 19C1 7 10 0 23 0C35 0 42 4 46 12Z"],
  [393, "M1 2H19V56H1ZM0 -13a10 10 0 1 0 20 0a10 10 0 1 0 -20 0Z"],
  [418, "M0 -20H18V56H0Z"],
  [442, "M0 -20H18V56H0Z"],
  [463, "M0 2H20L31 31L42 2H61L30 77H11L22 52Z"],
];

function Letters() {
  return LETTERS.map(([x, path]) => (
    <path key={x} transform={`translate(${x} 23)`} d={path} fillRule="evenodd" />
  ));
}

/** Horizontal signature. The kit's minimum width is 256 px. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 712 176" fill="currentColor" className={className} aria-hidden="true">
      <g transform="translate(0 1) scale(0.32)">
        <path d={SYMBOL} fillRule="evenodd" />
        <circle cx="359" cy="66" r="66" className="fill-tangerine" />
      </g>
      <g transform="translate(188 38)">
        <Letters />
      </g>
    </svg>
  );
}

/** Name only, for small interfaces. The kit's minimum width is 128 px. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 524 100" fill="currentColor" className={className} aria-hidden="true">
      <Letters />
    </svg>
  );
}
