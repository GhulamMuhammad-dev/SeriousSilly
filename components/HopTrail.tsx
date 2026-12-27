"use client";

import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(ScrollTrigger);

/**
 * A ball that hops between every `[data-hop]` element inside it as the page
 * scrolls. Decorative: without JavaScript, or with reduced motion, it rests on
 * the first or last stop and the content reads the same.
 */
export function HopTrail({
  children,
  ballClassName,
  className = "",
}: {
  children: React.ReactNode;
  /** Sets the ball's size. */
  ballClassName: string;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current!;
      const ball = ballRef.current!;
      const stops = gsap.utils.toArray<HTMLElement>("[data-hop]", root);
      if (stops.length < 2) return;

      const centre = (stop: HTMLElement) => {
        const frame = root.getBoundingClientRect();
        const box = stop.getBoundingClientRect();
        return {
          x: box.left - frame.left + (box.width - ball.offsetWidth) / 2,
          y: box.top - frame.top + (box.height - ball.offsetHeight) / 2,
        };
      };

      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: reduce)", () => {
        const rest = () => gsap.set(ball, { ...centre(stops.at(-1)!), autoAlpha: 1 });
        const resize = new ResizeObserver(rest);
        resize.observe(root);
        return () => resize.disconnect();
      });
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
        timeline.set(ball, { x: () => centre(stops[0]).x, y: () => centre(stops[0]).y, autoAlpha: 1 }, 0);
        stops.slice(1).forEach((stop, index) => {
          const previous = stops[index];
          const top = () => Math.min(centre(previous).y, centre(stop).y) - ball.offsetHeight * 1.6;
          timeline
            .to(ball, { x: () => centre(stop).x, duration: 1 }, index)
            .to(ball, { y: top, duration: 0.5, ease: "power1.out" }, index)
            .to(ball, { y: () => centre(stop).y, duration: 0.5, ease: "power1.in" }, index + 0.5);
        });
        timeline.render(0, true, true);
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      {children}
      <span
        ref={ballRef}
        aria-hidden="true"
        className={`pointer-events-none invisible absolute top-0 left-0 rounded-full bg-(--ball) ${ballClassName}`}
      />
    </div>
  );
}
