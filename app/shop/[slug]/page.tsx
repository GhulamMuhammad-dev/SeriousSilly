import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ClosingCall } from "@/components/layout/ClosingCall";
import { BuyButton } from "@/components/shop/BuyButton";
import { MediaBlock } from "@/components/ui/MediaBlock";
import { SampleTag } from "@/components/ui/SampleTag";
import { getProduct, products, productTypes } from "@/content/products";
import { formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({
    title: product.title,
    description: product.summary,
    path: `/shop/${product.slug}`,
    noindex: product.sample,
    hasOwnImage: true,
  });
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const { title, type, summary, sample, price, checkoutUrl } = product;

  return (
    <>
      <div className="wrap columns-brand gap-y-10 pt-8 pb-18 lg:pt-12 lg:pb-32">
        <div className="col-span-4 lg:col-span-12">
          <Link href="/shop" className="inline-flex min-h-11 items-center text-link">
            All tools and courses
          </Link>
          <h1 className="mt-4 type-display">{title}</h1>
          <p className="mt-4 max-w-[48ch] type-h2 font-normal">{summary}</p>
        </div>

        {/* The ticket stub, grown up: price, licence and the one action. */}
        <aside
          aria-label="Price and purchase"
          className="col-span-4 lg:sticky lg:top-32 lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:self-start"
        >
          <div className="ticket">
            <div className="ticket-face p-6 lg:p-8">
              <div className="flex items-center gap-4">
                <p className="type-technical">{productTypes[type].label}</p>
                {sample && <SampleTag>Sample product</SampleTag>}
              </div>
              <p className="mt-5 font-display text-display leading-none font-bold">{formatPrice(price)}</p>
              <p className="mt-5 border-t-4 border-dashed border-tangerine pt-5">{product.licence}</p>
              <BuyButton product={product} className="mt-6 w-full" />
              <p className="mt-4 type-caption text-graphite">
                {checkoutUrl
                  ? "Opens our payment provider, which handles payment, tax, receipts and delivery."
                  : "Not on sale yet. Send us a question and we’ll reply by email."}
              </p>
            </div>
          </div>
        </aside>

        <div className="col-span-4 space-y-16 lg:col-span-7 lg:row-start-2 lg:space-y-20">
          <ul className="grid gap-6">
            {product.previews.map((media, index) => (
              <li key={index}>
                <MediaBlock media={media} sizes="(min-width: 64rem) 58vw, 100vw" />
              </li>
            ))}
          </ul>

          <section aria-labelledby="about-product">
            <h2 id="about-product" className="type-h1">
              What it does
            </h2>
            <div className="mt-5 max-w-[62ch] space-y-4">
              {product.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section aria-labelledby="included">
            <h2 id="included" className="type-h1">
              What’s included
            </h2>
            <ul className="mt-5 border-t-3 border-ink">
              {product.included.map((item) => (
                <li key={item} className="border-b border-ink py-3">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {product.curriculum && (
            <section aria-labelledby="curriculum">
              <h2 id="curriculum" className="type-h1">
                Lessons
              </h2>
              <ol className="mt-5 border-t-3 border-ink">
                {product.curriculum.map(({ title: lesson, detail }, index) => (
                  <li key={lesson} className="grid grid-cols-[3rem_1fr] border-b border-ink py-4">
                    <span className="type-technical pt-1">{index + 1}</span>
                    <div>
                      <h3 className="font-bold">{lesson}</h3>
                      <p>{detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {product.requirements && (
            <section aria-labelledby="requirements">
              <h2 id="requirements" className="type-h1">
                What you need
              </h2>
              <ul className="mt-5 border-t-3 border-ink">
                {product.requirements.map((item) => (
                  <li key={item} className="border-b border-ink py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {product.faq.length > 0 && (
            <section aria-labelledby="faq">
              <h2 id="faq" className="type-h1">
                Questions
              </h2>
              <div className="mt-5 border-t-3 border-ink">
                {product.faq.map(({ question, answer }) => (
                  <details key={question} className="group border-b border-ink">
                    <summary className="flex min-h-14 list-none items-center justify-between gap-6 py-3 font-bold hover:bg-lilac [&::-webkit-details-marker]:hidden">
                      {question}
                      <span
                        aria-hidden="true"
                        className="mr-2 size-4 shrink-0 rounded-full bg-tangerine transition-transform duration-300 ease-settle group-open:translate-y-1.5 group-open:scale-125"
                      />
                    </summary>
                    <p className="max-w-[60ch] pb-5">{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      <ClosingCall
        title="Want us to do it?"
        body="If you need this problem solved in your own game, we can join your team."
      />

      {!sample && (
        <JsonLd
          data={{
            "@type": type === "course" ? ["Course", "Product"] : "Product",
            name: title,
            description: summary,
            url: absoluteUrl(`/shop/${product.slug}`),
            image: absoluteUrl(`/shop/${product.slug}/opengraph-image`),
            brand: { "@id": absoluteUrl("/#organization") },
            ...(type === "course" && { provider: { "@id": absoluteUrl("/#organization") } }),
            ...(price &&
              checkoutUrl && {
                offers: {
                  "@type": "Offer",
                  price: price.amount,
                  priceCurrency: price.currency,
                  url: absoluteUrl(`/shop/${product.slug}`),
                  availability: "https://schema.org/InStock",
                },
              }),
          }}
        />
      )}
    </>
  );
}
