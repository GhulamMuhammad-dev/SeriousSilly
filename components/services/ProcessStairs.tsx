import type { CSSProperties } from "react";
import { HopTrail } from "@/components/HopTrail";
import type { ProcessStep } from "@/content/types";

/**
 * The process drawn as the kit's Stairs. Climbs left to right on wide screens;
 * on phones each step reaches a little further out, so the ball comes down them.
 */
export function ProcessStairs({ steps }: { steps: ProcessStep[] }) {
  return (
    <HopTrail ballClassName="size-7 lg:size-16" className="pt-16 lg:pt-28">
      <ol
        className="lg:grid lg:auto-cols-fr lg:grid-flow-col lg:items-end"
        style={{ "--count": steps.length } as CSSProperties}
      >
        {steps.map(({ title, body }, index) => (
          <li
            key={title}
            style={{ "--i": index } as CSSProperties}
            className="stair relative bg-ink p-6 text-vanilla"
          >
            <span
              data-hop
              aria-hidden="true"
              className="absolute right-0 bottom-full size-7 lg:right-auto lg:left-6 lg:size-16"
            />
            <h3 className="type-h1 lg:text-[clamp(2.25rem,3.4vw,3.25rem)]">{title}</h3>
            <p className="mt-2 max-w-[44ch]">{body}</p>
          </li>
        ))}
      </ol>
    </HopTrail>
  );
}
