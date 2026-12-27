"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { createStageEngine, type FlightResult, type StageEngine } from "./stage-engine";

const LINES = ["We tune", "the", "bounce"];
const BEST_KEY = "serioussilly:best-bounces";
const DEFAULT_SILLINESS = 15;
const TAP_DISTANCE = 6;

const pad = (value: number) => String(value).padStart(2, "0");

function describeFlight({ bounces, silliness }: FlightResult, isBest: boolean) {
  const count = `${bounces} ${bounces === 1 ? "bounce" : "bounces"}.`;
  if (isBest && bounces > 9) return `${count} New best. Do it again so we believe you.`;
  if (silliness <= 0.5) return `${count} It landed exactly where we said it would.`;
  if (bounces > 15) return `${count} The headline would like a word.`;
  return `${count} Nobody could have predicted that. We tried.`;
}

/* Best score lives in localStorage, which may be blocked. */
const bestListeners = new Set<() => void>();
function readBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}
function saveBest(value: number) {
  try {
    localStorage.setItem(BEST_KEY, String(value));
  } catch {
    return;
  }
  bestListeners.forEach((listener) => listener());
}
function subscribeBest(listener: () => void) {
  bestListeners.add(listener);
  return () => void bestListeners.delete(listener);
}

export function BounceStage({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);
  const engineRef = useRef<StageEngine>(null);
  const sillinessRef = useRef(DEFAULT_SILLINESS / 100);
  const dragRef = useRef<{ id: number; x: number; y: number; moved: boolean }>(null);
  const touchedRef = useRef(false);

  const [silliness, setSilliness] = useState(DEFAULT_SILLINESS);
  const [bounces, setBounces] = useState(0);
  const [result, setResult] = useState("");
  const best = useSyncExternalStore(subscribeBest, readBest, () => 0);

  const mood = silliness > 50 ? "silly" : "serious";

  useGSAP(
    () => {
      const root = rootRef.current!;
      const find = <T extends Element>(selector: string) => root.querySelector<T>(selector)!;
      const parts = {
        stage: find<HTMLElement>(".stage"),
        type: find<HTMLElement>(".stage-type"),
        letters: gsap.utils.toArray<HTMLElement>(".stage-letter", root),
        ball: find<HTMLElement>(".stage-ball"),
        bumper: find<HTMLElement>(".stage-bumper"),
        canvas: find<HTMLCanvasElement>("canvas"),
      };

      const media = gsap.matchMedia();
      media.add(
        { reduce: "(prefers-reduced-motion: reduce)", allow: "(prefers-reduced-motion: no-preference)" },
        (context) => {
          const engine = createStageEngine(parts, {
            reducedMotion: Boolean(context.conditions?.reduce),
            getSilliness: () => sillinessRef.current,
            onBounce: setBounces,
            onLand: (flight) => {
              const isBest = flight.bounces > readBest();
              if (isBest) saveBest(flight.bounces);
              setResult(describeFlight(flight, isBest));
            },
          });
          engineRef.current = engine;

          let alive = true;
          document.fonts.ready.then(() => alive && engine.measure());
          const resize = new ResizeObserver(() => engine.measure());
          resize.observe(parts.stage);
          const visibility = new IntersectionObserver(([entry]) => engine.setOnScreen(entry.isIntersecting));
          visibility.observe(parts.stage);
          gsap.ticker.add(engine.tick);

          // Three hops at most, and none once someone has played.
          const hops = gsap.timeline({ delay: 0.7 });
          [0, 5, 11].forEach((at) => hops.call(() => void (touchedRef.current || engine.beckon()), undefined, at));

          return () => {
            alive = false;
            resize.disconnect();
            visibility.disconnect();
            gsap.ticker.remove(engine.tick);
            engineRef.current = null;
          };
        },
      );
    },
    { scope: rootRef },
  );

  function changeSilliness(value: number) {
    touchedRef.current = true;
    const stage = rootRef.current?.querySelector<HTMLElement>(".stage");
    const centre = engineRef.current?.ballCentre();
    if (stage && centre) {
      stage.style.setProperty("--bx", `${centre.x}px`);
      stage.style.setProperty("--by", `${centre.y}px`);
    }
    sillinessRef.current = value / 100;
    setSilliness(value);
  }

  function startDrag(event: React.PointerEvent<HTMLButtonElement>) {
    touchedRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
  }

  function moveDrag(event: React.PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current;
    if (!drag || drag.id !== event.pointerId) return;
    const offset = { x: event.clientX - drag.x, y: event.clientY - drag.y };
    if (!drag.moved && Math.hypot(offset.x, offset.y) < TAP_DISTANCE) return;
    drag.moved = true;
    engineRef.current?.aim(offset);
  }

  /** Taps, Enter and Space all arrive here as a click. A finished pull does not count twice. */
  function handleClick() {
    touchedRef.current = true;
    const pulled = dragRef.current?.moved;
    dragRef.current = null;
    if (!pulled) engineRef.current?.tap();
  }

  return (
    <section ref={rootRef} aria-label="Introduction">
      <div className="stage" data-mood={mood}>
        <div className="stage-silly" />
        <canvas aria-hidden="true" className="pointer-events-none absolute inset-0 z-1 size-full" />
        <div className="stage-bumper" aria-hidden="true" />

        <div className="wrap">
          <p aria-hidden="true" className="flex gap-6 pt-5 type-technical lg:pt-7">
            <span>Bounces {pad(bounces)}</span>
            <span>Best {pad(best)}</span>
          </p>

          <div className="stage-type pt-[0.8em] sm:pt-[0.42em]">
            {LINES.map((line, lineIndex) => (
              <span key={line} aria-hidden="true">
                {[...line].map((letter, i) =>
                  letter === " " ? (
                    <span key={i}>&nbsp;</span>
                  ) : (
                    <span key={i} className="stage-letter">
                      {letter}
                    </span>
                  ),
                )}
                {lineIndex === 0 && <br />}
                {lineIndex === 1 && (
                  <>
                    <br className="sm:hidden" />
                    <span className="hidden sm:inline">&nbsp;</span>
                  </>
                )}
              </span>
            ))}
            <button
              type="button"
              className="stage-ball"
              aria-label="Launch the ball"
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onPointerUp={() => engineRef.current?.release()}
              onPointerCancel={() => {
                dragRef.current = null;
                engineRef.current?.cancelAim();
              }}
              onClick={handleClick}
            >
              <span />
            </button>
          </div>
        </div>
      </div>

      <div className="wrap columns-brand gap-y-10 py-8 lg:py-10">
        <div className="col-span-4 lg:col-span-6">{children}</div>

        <div className="col-span-4 lg:col-span-5 lg:col-start-8">
          <div className="flex justify-between font-bold">
            <span>Serious</span>
            <span>Silly</span>
          </div>
          <div className="relative">
            {/* The wedge comes from the kit's Spring and Seesaw drawings. */}
            <svg
              viewBox="0 0 100 10"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-x-0 top-1/2 h-4 w-full -translate-y-1/2"
            >
              <path d="M0 4.4L100 0V10L0 5.6Z" className="fill-ink" />
            </svg>
            <input
              type="range"
              min="0"
              max="100"
              value={silliness}
              onChange={(event) => changeSilliness(Number(event.target.value))}
              aria-label="Tune the bounce, from serious to silly"
              aria-valuetext={`${silliness}% silly`}
              className="tuner relative block"
            />
          </div>
          <p className="mt-2 min-h-[3.1em]" aria-live="polite">
            {result || "Pull the full stop back and let go. A tap works too."}
          </p>
        </div>
      </div>
    </section>
  );
}
