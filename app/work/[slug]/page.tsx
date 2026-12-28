import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCall } from "@/components/layout/ClosingCall";
import { Scene } from "@/components/scenes/Scene";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MediaBlock } from "@/components/ui/MediaBlock";
import { Play } from "@/components/ui/Play";
import { SampleTag } from "@/components/ui/SampleTag";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { ProjectPoster } from "@/components/work/ProjectPoster";
import { getProject, projects, projectTypes } from "@/content/projects";
import type { ProjectType } from "@/content/types";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/work/${project.slug}`,
    noindex: project.sample,
    hasOwnImage: true,
  });
}

/** What each kind of project is called in structured data. */
const SCHEMA_TYPES: Record<ProjectType, string> = {
  film: "Movie",
  series: "TVSeries",
  brand: "CreativeWork",
  cinematic: "CreativeWork",
};

/** Gallery pieces alternate wide and narrow; a last odd one takes the full row. */
function gallerySpan(index: number, total: number) {
  if (index === total - 1 && index % 2 === 0) return "lg:col-span-12";
  return index % 4 === 0 || index % 4 === 3 ? "lg:col-span-7" : "lg:col-span-5";
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const { title, type, summary, sample, client, year, formats, cover, trailer, link } = project;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const facts = [
    { label: "Type", value: projectTypes[type].label },
    client && { label: "Client", value: client },
    year && !sample && { label: "Year", value: year },
    formats && { label: "Format", value: formats.join(", ") },
  ].filter((fact) => fact !== undefined && fact !== "" && fact !== false);

  return (
    <>
      <header data-field={project.field}>
        <Play onLoad className="wrap columns-brand items-center gap-y-6 py-10 lg:min-h-[36rem] lg:py-14">
          <div className="col-span-4 lg:col-span-6">
            {sample && <SampleTag>Sample project</SampleTag>}
            <h1 className="mt-5 type-display lg:text-[clamp(6rem,10vw,10rem)] lg:leading-[0.94]">{title}</h1>
            <p className="mt-6 max-w-[38ch] type-h2 font-normal">{summary}</p>
          </div>
          <div className="relative col-span-4 h-64 sm:h-96 lg:col-span-6 lg:h-[28rem]">
            {cover.kind === "image" ? (
              <Image
                src={cover.src}
                alt={cover.alt}
                fill
                sizes="(min-width: 64rem) 50vw, 100vw"
                loading="eager"
                fetchPriority="high"
                className="object-contain"
              />
            ) : (
              <Scene name={cover.scene} className="absolute inset-0 size-full p-[3%]" />
            )}
          </div>
        </Play>
      </header>

      <article>
        {sample && (
          <p className="wrap pt-8">
            <strong>This is a sample case study.</strong> The project is fictional and shows how real
            work will be presented here.
          </p>
        )}

        <div className="wrap columns-brand gap-y-12 pt-12 lg:pt-20">
          <section aria-labelledby="overview" className="col-span-4 lg:col-span-7">
            <h2 id="overview" className="type-h1">
              Overview
            </h2>
            <div className="mt-5 max-w-[62ch] space-y-4">
              {project.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {link && (
              <ButtonLink href={link.href} icon="external" className="mt-8">
                {link.label}
              </ButtonLink>
            )}
          </section>

          <div className="col-span-4 lg:col-span-4 lg:col-start-9">
            <dl className="border-t-3 border-ink">
              {facts.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[7rem_1fr] border-b border-ink py-3">
                  <dt className="text-graphite">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[7rem_1fr] border-b-3 border-ink py-3">
                <dt className="text-graphite">Our role</dt>
                <dd className="font-bold">
                  <ul>
                    {project.role.map((role) => (
                      <li key={role}>{role}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {trailer && (
          <div className="wrap pt-16 lg:pt-24">
            <h2 className="sr-only">Trailer</h2>
            <VideoPlayer video={trailer} />
          </div>
        )}

        <div className="wrap columns-brand gap-y-12 py-16 lg:py-28">
          <section className="col-span-4 lg:col-span-6 lg:pr-8">
            <p className="font-bold">The problem</p>
            <h2 className="mt-2 type-h1">{project.challenge.heading}</h2>
            <div className="mt-5 max-w-[52ch] space-y-4">
              {project.challenge.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
          {/* The answer lands one step lower than the question. */}
          <section className="col-span-4 lg:col-span-6 lg:mt-28 lg:border-l-3 lg:border-ink lg:pl-8">
            <p className="font-bold">What we did</p>
            <h2 className="mt-2 type-h1">{project.solution.heading}</h2>
            <div className="mt-5 max-w-[52ch] space-y-4">
              {project.solution.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        </div>

        {project.gallery.length > 0 && (
          <section aria-labelledby="gallery" className="wrap">
            <h2 id="gallery" className="sr-only">
              Gallery
            </h2>
            <ul className="columns-brand gap-y-8">
              {project.gallery.map((media, index) => (
                <li key={index} className={`col-span-4 ${gallerySpan(index, project.gallery.length)}`}>
                  <MediaBlock media={media} sizes="(min-width: 64rem) 58vw, 100vw" />
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="wrap columns-brand gap-y-12 py-16 lg:py-28">
          <section aria-labelledby="tech" className="col-span-4 lg:col-span-5">
            <h2 id="tech" className="type-h2">
              Made with
            </h2>
            <ul className="mt-4 space-y-1">
              {project.tech.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="credits" className="col-span-4 lg:col-span-6 lg:col-start-7">
            <h2 id="credits" className="type-h2">
              Credits
            </h2>
            <dl className="mt-4">
              {project.credits.map(({ role, name }) => (
                <div key={role} className="grid gap-x-6 py-1 sm:grid-cols-2">
                  <dt className="text-graphite">{role}</dt>
                  <dd>{name}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </article>

      {next !== project && (
        <section aria-labelledby="next-project" className="wrap pb-18 lg:pb-32">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
            <h2 id="next-project" className="type-h1">
              Next project
            </h2>
            <Link href="/work" className="inline-flex min-h-11 items-center text-link">
              Back to all work
            </Link>
          </div>
          <ProjectPoster project={next} />
        </section>
      )}

      <ClosingCall
        title="Got a scene that falls flat?"
        body="That’s our favourite kind of email. Send a script, a sketch or a paragraph."
      />

      {!sample && (
        <JsonLd
          data={{
            "@type": SCHEMA_TYPES[type],
            name: title,
            description: summary,
            url: absoluteUrl(`/work/${project.slug}`),
            image: absoluteUrl(`/work/${project.slug}/opengraph-image`),
            creator: { "@id": absoluteUrl("/#organization") },
          }}
        />
      )}
    </>
  );
}
