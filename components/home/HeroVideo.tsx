"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** Phones, held either way up. */
const PHONE = "(max-width: 47.99rem), (pointer: coarse) and (max-height: 31.25rem)";

type Clip = {
  name: string;
  /** How dark the ink over the footage is. */
  tint: string;
  poster?: string;
  /** Height of each black bar baked into the footage, as a share of the frame. They get cropped. */
  bars?: number;
  /** Which part stays in view when the sides are cropped, from 0% (left) to 100% (right). */
  focus?: string;
};

/** Played in order, then from the start. */
const CLIPS: Clip[] = [
  { name: "hero_loop", poster: "/media/hero_loop_poster.webp", tint: "55%" },
  { name: "shooter_loop", tint: "68%" },
  { name: "card_loop", tint: "66%" },
  { name: "boss_loop", tint: "55%", bars: 0.132, focus: "60%" },
];

/** The next clip opens this long before the current one ends. Longer than the CSS iris. */
const OVERLAP_SECONDS = 1.2;

/**
 * Footage behind the stage: each clip opens over the last, forever. The browser
 * downloads only the sources that match the device, and nothing but the poster
 * until the page is running. It rests while off screen, and waits to be asked
 * if motion is reduced.
 */
export function HeroVideo() {
  const videosRef = useRef<(HTMLVideoElement | null)[]>([]);
  const currentRef = useRef(0);
  const openingRef = useRef(false);
  const wantedRef = useRef(true);
  const [current, setCurrent] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const [playing, setPlaying] = useState(false);

  /** The browser may refuse, in low power mode for example. The poster stays. */
  const play = () => void videosRef.current[currentRef.current]?.play().catch(() => {});
  const pause = () => videosRef.current.forEach((video) => video?.pause());

  useEffect(() => {
    wantedRef.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) pause();
      else if (wantedRef.current) play();
    });
    observer.observe(videosRef.current[0]!);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    wantedRef.current = !playing;
    if (playing) pause();
    else play();
  }

  /** Fetch the next clip once this one is running, so the two never compete. */
  function handlePlaying(index: number) {
    if (index !== currentRef.current) return;
    const next = videosRef.current[(index + 1) % CLIPS.length];
    if (next) next.preload = "auto";
  }

  async function handleTimeUpdate(index: number) {
    const video = videosRef.current[index];
    const nextIndex = (index + 1) % CLIPS.length;
    const next = videosRef.current[nextIndex];
    if (!video || !next || index !== currentRef.current || openingRef.current || video.paused) return;
    if (!(video.duration - video.currentTime < OVERLAP_SECONDS)) return;
    if (next.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) return;

    openingRef.current = true;
    try {
      if (next.currentTime > 0) next.currentTime = 0;
      await next.play();
      currentRef.current = nextIndex;
      setCurrent(nextIndex);
      setSwapped(true);
    } catch {
      // Refused or paused meanwhile. The current clip carries on.
    } finally {
      openingRef.current = false;
    }
  }

  function handleEnded(index: number) {
    const video = videosRef.current[index]!;
    video.currentTime = 0;
    // Still current means the next clip was not ready, so go round again.
    if (index === currentRef.current) play();
  }

  const previous = (current + CLIPS.length - 1) % CLIPS.length;

  return (
    <>
      <div className="stage-video" aria-hidden="true">
        {CLIPS.map(({ name, poster, tint, bars, focus }, index) => (
          <div
            key={name}
            className="stage-clip"
            data-current={index === current || undefined}
            data-previous={index === previous || undefined}
            data-opening={(swapped && index === current) || undefined}
            style={{ "--tint": tint, "--bars": bars, "--focus": focus } as React.CSSProperties}
          >
            <video
              ref={(element) => {
                videosRef.current[index] = element;
              }}
              poster={poster}
              preload="none"
              muted
              playsInline
              disablePictureInPicture
              tabIndex={-1}
              onPlay={() => index === currentRef.current && setPlaying(true)}
              onPause={() => index === currentRef.current && setPlaying(false)}
              onPlaying={() => handlePlaying(index)}
              onTimeUpdate={() => handleTimeUpdate(index)}
              onEnded={() => handleEnded(index)}
            >
              <source src={`/media/${name}_mobile_720p.mp4`} type="video/mp4" media={PHONE} />
              <source src={`/media/${name}.mp4`} type="video/mp4" />
            </video>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute top-2 right-2 z-3 grid size-11 place-items-center lg:top-4 lg:right-4"
      >
        <Icon name={playing ? "pause" : "play"} />
      </button>
    </>
  );
}
