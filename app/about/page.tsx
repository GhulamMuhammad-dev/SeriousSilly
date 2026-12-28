import Image from "next/image";
import { Manifesto } from "@/components/about/Manifesto";
import { ClosingCall } from "@/components/layout/ClosingCall";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoPlayer } from "@/components/ui/VideoPlayer";
import { manifesto, story, values } from "@/content/studio";
import { team } from "@/content/team";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "serioussilly is an independent storytelling and animation studio. One half of our name cares about every frame. The other half moves the ground.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader title="Half serious, half the other thing" />

      <section aria-label="Our story" className="wrap columns-brand gap-y-10 pb-18 lg:pb-32">
        <Image
          src="/media/flick.jpg"
          alt="Halftone illustration of a hand flicking a large orange disc into the air."
          width={1536}
          height={1024}
          sizes="(min-width: 64rem) 58vw, 100vw"
          loading="eager"
          fetchPriority="high"
          className="col-span-4 h-auto w-full lg:col-span-7"
        />
        <div className="col-span-4 max-w-[52ch] space-y-5 self-end lg:col-span-5 lg:pl-6">
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section data-field="ink" aria-labelledby="manifesto-heading" className="section-y">
        <div className="wrap">
          <h2 id="manifesto-heading" className="type-h2">
            How we make things
          </h2>
          <div className="mt-10 lg:mt-14">
            <Manifesto lines={manifesto} />
          </div>
        </div>
      </section>

      <section aria-labelledby="values-heading" className="wrap section-y">
        <h2 id="values-heading" className="type-display">
          House rules
        </h2>
        <ul className="mt-10 columns-brand gap-y-0 lg:mt-14">
          {values.map(({ title, body }) => (
            <li key={title} className="col-span-4 border-t-3 border-ink py-6 lg:col-span-6 lg:py-10 lg:pr-10">
              <h3 className="type-h1">{title}</h3>
              <p className="mt-3 max-w-[44ch]">{body}</p>
            </li>
          ))}
        </ul>
      </section>

      {team.length > 0 && (
        <section aria-labelledby="team-heading" className="wrap pb-18 lg:pb-32">
          <h2 id="team-heading" className="type-display">
            The people
          </h2>
          <ul className="mt-10 columns-brand gap-y-10">
            {team.map(({ name, role, bio, photo }) => (
              <li key={name} className="col-span-4 sm:col-span-2 lg:col-span-4">
                {photo && (
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={800}
                    height={1000}
                    sizes="(min-width: 64rem) 30vw, 50vw"
                    className="aspect-[4/5] w-full object-cover"
                  />
                )}
                <h3 className="mt-4 type-h2">{name}</h3>
                <p>{role}</p>
                {bio && <p className="mt-2 max-w-[40ch]">{bio}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="ident-heading" className="wrap columns-brand gap-y-6 pb-18 lg:pb-32">
        <div className="col-span-4 lg:col-span-4">
          <h2 id="ident-heading" className="type-h1">
            Four seconds, one small disaster
          </h2>
          <p className="mt-4 max-w-[36ch]">
            Our studio ident is one jump with a problem in the middle. It has sound effects and no
            speech.
          </p>
        </div>
        <div className="col-span-4 lg:col-span-8">
          <VideoPlayer
            video={{
              kind: "video",
              src: "/media/ident.mp4",
              poster: "/media/ident-poster.png",
              title: "the studio ident",
              description:
                "A spring squeezes down and launches an orange ball. The ball hits a lilac bumper, flies back and lands as the dot on the serioussilly logo while the letters tumble into place.",
            }}
          />
        </div>
      </section>

      <ClosingCall title="Come and tell us one" body="Clients, collaborators and people with strange ideas are all welcome." action="Say hello" />
    </>
  );
}
