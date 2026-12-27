import Image from "next/image";
import Link from "next/link";
import { projectTypes } from "@/content/projects";
import type { Project } from "@/content/types";
import { Scene } from "@/components/scenes/Scene";
import { Play } from "@/components/ui/Play";
import { SampleTag } from "@/components/ui/SampleTag";

/**
 * One project as one poster: a flat field, a short headline, a single drawing.
 * The layout follows the poster's own width, not the screen's.
 */
export function ProjectPoster({
  project,
  heading: Heading = "h3",
  className = "",
}: {
  project: Project;
  heading?: "h2" | "h3";
  className?: string;
}) {
  const { slug, title, type, summary, platforms, cover, field, sample } = project;
  const facts = [projectTypes[type].label, ...(platforms ?? [])];

  return (
    <article data-field={field} className={`poster @container relative h-full overflow-clip ${className}`}>
      {field === "vanilla" && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 border-3 border-ink" />
      )}
      <Play className="flex h-full min-h-[30rem] flex-col gap-8 p-6 @min-[44rem]:min-h-[34rem] @min-[44rem]:flex-row @min-[44rem]:p-10">
        <div className="flex flex-col @min-[44rem]:w-[44%] @min-[44rem]:shrink-0">
          <Heading className="type-h1 @min-[30rem]:text-[clamp(2.75rem,12cqw,5.5rem)] @min-[44rem]:text-[clamp(3rem,9cqw,7.5rem)] @min-[30rem]:leading-[0.98]">
            <Link
              href={`/work/${slug}`}
              className="outline-none after:absolute after:inset-0 focus-visible:after:outline-3 focus-visible:after:-outline-offset-8 focus-visible:after:outline-text"
            >
              <span className="poster-title-line">{title}</span>
            </Link>
          </Heading>
          <p className="mt-4 max-w-[36ch]">{summary}</p>
          <div className="mt-auto hidden flex-wrap items-center gap-x-5 gap-y-3 pt-6 @min-[44rem]:flex">
            <Facts facts={facts} sample={sample} />
          </div>
        </div>

        <div className="relative flex min-h-48 grow items-center justify-center">
          {cover.kind === "image" ? (
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              sizes="(min-width: 64rem) 50vw, 100vw"
              className="object-contain"
            />
          ) : (
            <Scene name={cover.scene} className="absolute inset-0 size-full p-[4%]" />
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 @min-[44rem]:hidden">
          <Facts facts={facts} sample={sample} />
        </div>
      </Play>
    </article>
  );
}

function Facts({ facts, sample }: { facts: string[]; sample?: boolean }) {
  return (
    <>
      <p className="type-technical">{facts.join(" / ")}</p>
      {sample && <SampleTag />}
    </>
  );
}
