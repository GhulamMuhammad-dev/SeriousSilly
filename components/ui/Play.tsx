"use client";

import { useEffect, useRef } from "react";

const LONGEST_SCENE_MS = 2100;

/**
 * Lets the drawing inside perform its one action: on hover, on keyboard focus,
 * and once when scrolled into view on touch screens. A started action always
 * finishes, so nothing snaps back when the pointer leaves.
 */
export function Play({
  children,
  className,
  onLoad = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** Also perform once as soon as the drawing is visible, on any device. */
  onLoad?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function play() {
    const element = ref.current;
    if (!element || element.dataset.play !== undefined) return;
    element.dataset.play = "";
    timer.current = setTimeout(() => delete element.dataset.play, LONGEST_SCENE_MS);
  }

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const playsInView = onLoad || window.matchMedia("(hover: none)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { threshold: 0.6 },
    );
    if (playsInView) observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(timer.current);
      delete element.dataset.play;
    };
  }, [onLoad]);

  return (
    <div ref={ref} className={className} onPointerEnter={play} onFocus={play}>
      {children}
    </div>
  );
}
