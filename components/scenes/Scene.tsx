import type { CSSProperties } from "react";
import type { SceneName } from "@/content/types";

/**
 * Brand kit illustrations, redrawn as components so they follow the field
 * colours. Motion lives in globals.css and runs while a parent has data-play.
 */

const index = (i: number) => ({ "--i": i }) as CSSProperties;

function Seesaw() {
  return (
    <>
      <g className="seesaw-plank">
        <path d="M15 287L355 210L369 243L25 323Z" fill="var(--figure)" />
        <circle cx="75" cy="214" r="48" fill="var(--counter)" className="seesaw-weight" />
      </g>
      <path d="M140 383L204 277L270 383Z" fill="var(--figure)" />
      <circle cx="193" cy="250" r="16" fill="var(--counter)" />
      <circle cx="321" cy="68" r="61" fill="var(--ball)" className="seesaw-ball" />
      <path
        d="M288 144L274 184M319 145V166M236 69L197 62"
        className="seesaw-ticks"
        stroke="var(--figure)"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

function Spring() {
  return (
    <>
      <path
        d="M184 146C310 100 335 193 180 193S45 265 200 242S340 327 200 300S76 361 196 361"
        className="spring-coil"
        stroke="var(--figure)"
        strokeWidth="20"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M55 386L336 356L351 394H55Z" fill="var(--figure)" />
      <circle cx="199" cy="76" r="70" fill="var(--ball)" className="spring-ball" />
      <path
        d="M80 52L115 92M310 48L277 92M76 110L104 118M320 106L292 116"
        className="spring-ticks"
        stroke="var(--figure)"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
    </>
  );
}

function Stairs() {
  return (
    <>
      <path d="M14 338H122V254H225V169H380V385H14Z" fill="var(--figure)" />
      <path
        d="M53 298Q116 106 155 213Q180 51 228 101"
        stroke="var(--figure)"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <g className="stairs-x">
        <circle cx="310" cy="91" r="62" fill="var(--ball)" className="stairs-y" />
      </g>
    </>
  );
}

const SKIP_DOTS = [
  [9, 118, 8],
  [43, 90, 12],
  [87, 74, 17],
  [141, 80, 22],
  [200, 100, 28],
  [257, 61, 34],
];

function Skip() {
  return (
    <>
      {SKIP_DOTS.map(([cx, cy, r], i) => (
        <circle key={cx} cx={cx} cy={cy} r={r} fill="var(--figure)" className="skip-dot" style={index(i)} />
      ))}
      <circle cx="329" cy="43" r="42" fill="var(--ball)" className="skip-ball" />
    </>
  );
}

const ECHO_X = [80, 113, 146, 179, 212, 245, 278];

function Echo() {
  return ECHO_X.map((cx, i) => {
    const isBall = i === ECHO_X.length - 1;
    const echo = i % 2 ? "var(--echo-b)" : "var(--echo-a)";
    return (
      <circle
        key={cx}
        cx={cx}
        cy="80"
        r="80"
        fill={isBall ? "var(--ball)" : echo}
        className="echo-disc"
        style={{ "--gather": `${180 - cx}px` } as CSSProperties}
      />
    );
  });
}

const RING_RADII = [196, 172, 148, 124, 100, 76, 54];

function Rings() {
  return (
    <>
      {RING_RADII.map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="200"
          r={r}
          fill={i % 2 ? "var(--field)" : "var(--figure)"}
          className="ring"
          style={index(RING_RADII.length - i)}
        />
      ))}
      <circle cx="200" cy="200" r="34" fill="var(--ball)" className="ring" style={index(0)} />
    </>
  );
}

function Launch() {
  return (
    <>
      <path
        d="M0 25L136 39L136 59Z M18 76L130 68L132 82Z M66 114L141 91L146 104Z"
        fill="var(--figure)"
        className="launch-lines"
      />
      <circle cx="214" cy="62" r="61" fill="var(--ball)" className="launch-ball" />
    </>
  );
}

const SCENES: Record<SceneName, { viewBox: string; Drawing: () => React.ReactNode }> = {
  seesaw: { viewBox: "0 0 384 390", Drawing: Seesaw },
  spring: { viewBox: "20 0 360 396", Drawing: Spring },
  stairs: { viewBox: "0 20 384 370", Drawing: Stairs },
  skip: { viewBox: "0 0 372 130", Drawing: Skip },
  echo: { viewBox: "0 0 360 160", Drawing: Echo },
  rings: { viewBox: "0 0 400 400", Drawing: Rings },
  launch: { viewBox: "0 0 280 125", Drawing: Launch },
};

export function Scene({ name, className = "" }: { name: SceneName; className?: string }) {
  const { viewBox, Drawing } = SCENES[name];
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={`scene ${className}`}>
      <Drawing />
    </svg>
  );
}
