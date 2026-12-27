"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** Phones, held either way up. */
const PHONE = "(max-width: 47.99rem), (pointer: coarse) and (max-height: 31.25rem)";

/**
 * Looping footage behind the stage. The browser downloads only the source that
 * matches the device, and nothing but the poster until the page is running.
 * It rests while off screen, and waits to be asked if motion is reduced.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const wantedRef = useRef(true);
  const [playing, setPlaying] = useState(false);

  /** The browser may refuse, in low power mode for example. The poster stays. */
  const play = () => void videoRef.current?.play().catch(() => {});

  useEffect(() => {
    const video = videoRef.current!;
    wantedRef.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (wantedRef.current) play();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    wantedRef.current = !playing;
    if (playing) videoRef.current?.pause();
    else play();
  }

  return (
    <>
      <div className="stage-video" aria-hidden="true">
        <video
          ref={videoRef}
          poster="/media/hero_loop_poster.webp"
          preload="none"
          loop
          muted
          playsInline
          disablePictureInPicture
          tabIndex={-1}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/media/hero_loop_mobile_720p.mp4" type="video/mp4" media={PHONE} />
          <source src="/media/hero_loop.mp4" type="video/mp4" />
        </video>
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
