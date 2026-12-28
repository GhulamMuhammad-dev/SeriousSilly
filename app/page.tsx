import Link from "next/link";
import { BounceStage } from "@/components/home/BounceStage";
import { ClosingCall } from "@/components/layout/ClosingCall";
import { ProductTicket } from "@/components/shop/ProductTicket";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Underlined } from "@/components/ui/Underlined";
import { ProjectPoster } from "@/components/work/ProjectPoster";
import { products } from "@/content/products";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { studio } from "@/content/studio";
import { pageMetadata } from "@/lib/metadata";
import { posterSpan } from "@/lib/poster-rhythm";

export const metadata = {
  ...pageMetadata({
    title: "serioussilly. Storytelling and animation studio",
    description: studio.description,
    path: "/",
  }),
  title: { absolute: "serioussilly. Storytelling and animation studio" },
};

export default function HomePage() {
  const featuredProjects = projects.filter((project) => project.featured);
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <>
      <h1 className="sr-only">serioussilly, a storytelling and animation studio. We tune the bounce.</h1>
      <BounceStage>
        <p className="max-w-[46ch]">
          We’re a storytelling and animation studio. We write, design and animate films, series,
          brand stories and game cinematics, and we care a lot about the pause before the fall.
        </p>
        <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
          <ButtonLink href="/contact">Start a project</ButtonLink>
          <ButtonLink href="/work" variant="secondary" icon={null}>
            See the work
          </ButtonLink>
        </div>
      </BounceStage>

      {featuredProjects.length > 0 && (
        <section aria-labelledby="work-heading" className="wrap pt-16 pb-18 lg:pt-20 lg:pb-32">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 pb-8 lg:pb-12">
            <h2 id="work-heading" className="type-display">
              Work that <Underlined>bounces back</Underlined>
            </h2>
            <Link href="/work" className="inline-flex min-h-11 items-center text-link">
              See all the work
            </Link>
          </div>
          <ul className="columns-brand">
            {featuredProjects.map((project, index) => (
              <li key={project.slug} className={`col-span-4 ${posterSpan(index, featuredProjects.length)}`}>
                <ProjectPoster project={project} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section data-field="tangerine" aria-labelledby="services-heading" className="section-y">
        <div className="wrap columns-brand gap-y-10">
          <div className="col-span-4 lg:col-span-5">
            <h2 id="services-heading" className="type-display max-w-[9ch]">
              Hire the serious half
            </h2>
            <p className="mt-6 max-w-[36ch]">The silly half comes along at no extra charge.</p>
            <ButtonLink href="/services" className="mt-8">
              See how we work
            </ButtonLink>
          </div>
          <ul className="col-span-4 lg:col-span-6 lg:col-start-7">
            {services.map((service) => (
              <li key={service.slug} className="border-t-3 border-ink py-5 last:border-b-3 lg:py-6">
                <p>{service.prompt}</p>
                <h3 className="mt-1 type-h2">{service.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section aria-labelledby="shop-heading" className="wrap section-y">
          <div className="columns-brand items-end gap-y-4 pb-8 lg:pb-12">
            <h2 id="shop-heading" className="col-span-4 type-display lg:col-span-7">
              Take something home
            </h2>
            <p className="col-span-4 max-w-[40ch] lg:col-span-5">
              The things we use ourselves, packed for people telling their own stories.
            </p>
          </div>
          <ul className="grid gap-4 lg:gap-6">
            {featuredProducts.map((product) => (
              <li key={product.slug}>
                <ProductTicket product={product} />
              </li>
            ))}
          </ul>
          <Link href="/shop" className="mt-8 inline-flex min-h-11 items-center text-link">
            See everything in the shop
          </Link>
        </section>
      )}

      <ClosingCall
        title="What happens next in yours?"
        body="Tell us the story, or the half of it you have. A rough idea is plenty."
      />
    </>
  );
}
