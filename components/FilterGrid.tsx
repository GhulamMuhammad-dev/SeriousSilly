"use client";

import { useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Flip } from "gsap/Flip";
import { gsap, useGSAP } from "@/lib/gsap";
import { posterSpan } from "@/lib/poster-rhythm";

gsap.registerPlugin(Flip);

export type FilterItem = { id: string; type: string; node: React.ReactNode };
export type FilterOption = { value: string; label: string };

/**
 * Filters a list by `?type=`. The filters are real links, so they can be
 * shared, opened in a new tab and used without JavaScript. When JavaScript is
 * running, items slide to their new places instead of reloading the page.
 */
export function FilterGrid({
  items,
  options,
  layout,
  label,
}: {
  items: FilterItem[];
  options: FilterOption[];
  layout: "posters" | "list";
  label: string;
}) {
  const pathname = usePathname();
  const requested = useSearchParams().get("type");
  const active = options.some((option) => option.value === requested) ? requested : null;
  const visible = active ? items.filter((item) => item.type === active) : items;

  const listRef = useRef<HTMLUListElement>(null);
  const before = useRef<Flip.FlipState>(null);
  const [announcement, setAnnouncement] = useState("");

  useGSAP(
    () => {
      const state = before.current;
      before.current = null;
      if (!state || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      Flip.from(state, {
        targets: listRef.current!.children,
        duration: 0.55,
        ease: "back.out(1.2)",
        scale: false,
        onEnter: (entering) =>
          gsap.from(entering, { y: 60, opacity: 0, duration: 0.45, ease: "back.out(1.4)" }),
      });
    },
    { dependencies: [active], scope: listRef },
  );

  function choose(event: React.MouseEvent<HTMLAnchorElement>, option: FilterOption | null) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if ((option?.value ?? null) === active) return;
    before.current = Flip.getState(listRef.current!.children);
    window.history.pushState(null, "", option ? `${pathname}?type=${option.value}` : pathname);
    const count = option ? items.filter((item) => item.type === option.value).length : items.length;
    setAnnouncement(`${option?.label ?? "All"}: showing ${count}`);
  }

  const chips = [null, ...options.filter((option) => items.some((item) => item.type === option.value))];

  return (
    <div className="wrap pb-18 lg:pb-32">
      {chips.length > 2 && (
        <nav aria-label={label}>
          <ul className="flex flex-wrap gap-2 pb-8 lg:pb-10">
            {chips.map((option) => (
              <li key={option?.value ?? "all"}>
                <a
                  href={option ? `${pathname}?type=${option.value}` : pathname}
                  onClick={(event) => choose(event, option)}
                  aria-current={(option?.value ?? null) === active}
                  className="chip"
                >
                  {option?.label ?? "All"}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
      <ul ref={listRef} className={layout === "posters" ? "columns-brand" : "grid gap-4 lg:gap-6"}>
        {visible.map((item, index) => (
          <li
            key={item.id}
            data-flip-id={item.id}
            className={layout === "posters" ? `col-span-4 ${posterSpan(index, visible.length)}` : undefined}
          >
            {item.node}
          </li>
        ))}
      </ul>
    </div>
  );
}
