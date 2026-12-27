import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section data-field="lilac" className="overflow-clip">
      <div className="wrap pt-14 lg:pt-20">
        <h1 className="type-display">You found a shortcut</h1>
        <p className="mt-5 max-w-[44ch]">
          We missed this one, and it doesn’t lead anywhere yet. The page may have moved, or the
          address may have a typo.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Go to the home page</ButtonLink>
          <ButtonLink href="/work" variant="secondary" icon={null}>
            See the work
          </ButtonLink>
        </div>
        {/* 4, ball, 4. The numbers stand on the footer; the ball does not stand still. */}
        <div
          aria-hidden="true"
          className="mt-28 flex items-end font-display text-[min(44vw,30rem)] leading-[0.72] font-bold [--hop:-45%] lg:mt-36"
        >
          <span className="translate-y-[0.02em]">4</span>
          <span className="hop-loop hop mx-[0.03em] block size-[0.46em] rounded-full bg-tangerine" />
          <span className="translate-y-[0.02em]">4</span>
        </div>
      </div>
    </section>
  );
}
