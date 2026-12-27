import Link from "next/link";
import { productTypes } from "@/content/products";
import type { Product } from "@/content/types";
import { Scene } from "@/components/scenes/Scene";
import { Play } from "@/components/ui/Play";
import { SampleTag } from "@/components/ui/SampleTag";
import { formatPrice } from "@/lib/format";
import { BuyButton } from "./BuyButton";

/** A product as a ticket: picture, description, then a stub with the price and action. */
export function ProductTicket({
  product,
  heading: Heading = "h3",
}: {
  product: Product;
  heading?: "h2" | "h3";
}) {
  const { slug, title, type, summary, previews, field, sample } = product;
  const scene = previews.find((preview) => preview.kind === "scene");

  return (
    <article className="ticket">
      <Play className="ticket-face grid lg:grid-cols-[14rem_1fr_17rem] xl:grid-cols-[17rem_1fr_19rem]">
        <div data-field={field} className="flex h-44 items-center justify-center p-6 lg:h-full lg:min-h-60">
          {scene && <Scene name={scene.scene} className="size-full max-h-44" />}
        </div>

        <div className="p-6 lg:p-8">
          <div className="flex items-center gap-4">
            <p className="type-technical">{productTypes[type].label}</p>
            {sample && <SampleTag />}
          </div>
          <Heading className="mt-3 type-h1">{title}</Heading>
          <p className="mt-3 max-w-[44ch]">{summary}</p>
          <Link href={`/shop/${slug}`} className="mt-4 inline-flex min-h-11 items-center text-link">
            See what’s inside<span className="sr-only"> {title}</span>
          </Link>
        </div>

        <div className="ticket-stub flex flex-wrap items-center justify-between gap-4 p-6 lg:flex-col lg:items-start lg:justify-end lg:p-8">
          <p className="font-display text-h1 leading-none font-bold">{formatPrice(product.price)}</p>
          <BuyButton product={product} />
        </div>
      </Play>
    </article>
  );
}
