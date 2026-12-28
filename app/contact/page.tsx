import Image from "next/image";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProduct } from "@/content/products";
import { studio } from "@/content/studio";
import { isEnquiryType } from "@/lib/contact-schema";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Start a project with serioussilly, or tell us about a story you’d like animated.",
  path: "/contact",
});

/** Gives a slow mail server time to answer before the host stops the action. */
export const maxDuration = 30;

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const query = await searchParams;
  // Only names we already know are put in the form, never text from the URL.
  const product = typeof query.product === "string" ? getProduct(query.product) : undefined;
  const type = product ? "other" : isEnquiryType(query.type) ? query.type : "";

  return (
    <>
      <PageHeader
        title="Your move"
        intro="Tell us what you’re making, or what you wish someone would make. A rough idea is plenty."
      />
      <div className="wrap columns-brand gap-y-14 pb-18 lg:pb-32">
        <div className="col-span-4 lg:col-span-7">
          <ContactForm
            initialValues={{
              name: "",
              email: "",
              type,
              budget: "",
              message: product ? `I’d like to know more about ${product.title}.\n\n` : "",
            }}
          />
        </div>
        <aside className="col-span-4 lg:col-span-4 lg:col-start-9">
          <Image
            src="/media/flick.jpg"
            alt=""
            width={1536}
            height={1024}
            sizes="(min-width: 64rem) 32vw, 100vw"
            className="h-auto w-full"
          />
          <h2 className="mt-8 type-h2">Prefer email?</h2>
          <a href={`mailto:${studio.email}`} className="mt-1 inline-block py-2 break-all text-link">
            {studio.email}
          </a>
          {studio.socials.length > 0 && (
            <>
              <h2 className="mt-8 type-h2">Find us elsewhere</h2>
              <ul className="mt-1">
                {studio.socials.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} className="inline-flex min-h-11 items-center text-link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>
    </>
  );
}
