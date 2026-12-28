import { ClosingCall } from "@/components/layout/ClosingCall";
import { ProcessStairs } from "@/components/services/ProcessStairs";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { process, services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Hire serioussilly for short films and series, story development, brand stories, game cinematics and trailers, and character design and animation.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Bring us the odd one"
        intro="Clients tend to arrive with one of these sentences. If yours is on the list, you’re in the right place. If it isn’t, we’d like to hear it."
      >
        <ButtonLink href="/contact?type=animation" className="mt-8">
          Start a project
        </ButtonLink>
      </PageHeader>

      <section aria-label="What we do" className="wrap pb-18 lg:pb-32">
        <ul>
          {services.map((service) => (
            <li
              key={service.slug}
              id={service.slug}
              className="columns-brand gap-y-5 border-t-3 border-ink py-10 lg:py-14"
            >
              <p className="col-span-4 type-h1 lg:col-span-6 lg:pr-10">{service.prompt}</p>
              <div className="col-span-4 lg:col-span-6">
                <h2 className="type-h2">{service.title}</h2>
                <p className="mt-3 max-w-[58ch]">{service.body}</p>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
                  {service.deliverables.map((item) => (
                    <li key={item} className="relative pl-4 font-bold">
                      <span aria-hidden="true" className="absolute top-[0.6em] left-0 size-2 rounded-full bg-tangerine" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section data-field="tangerine" aria-labelledby="process-heading" className="pt-18 lg:pt-28">
        <div className="lg:wrap">
          <h2 id="process-heading" className="max-w-[12ch] px-5 type-display md:px-10 lg:px-0">
            One step at a time
          </h2>
          <ProcessStairs steps={process} />
        </div>
      </section>

      <ClosingCall
        title="Say the sentence"
        body="Tell us what’s going on in your own words. We’ll reply with questions, not a brochure."
      />
    </>
  );
}
