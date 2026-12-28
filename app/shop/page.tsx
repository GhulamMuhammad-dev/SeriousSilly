import { notFound } from "next/navigation";
import { FilterGrid } from "@/components/FilterGrid";
import { ClosingCall } from "@/components/layout/ClosingCall";
import { ProductTicket } from "@/components/shop/ProductTicket";
import { PageHeader } from "@/components/ui/PageHeader";
import { products, productTypes } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Shop",
  description: "Tools and courses for people who tell stories, from the serioussilly studio.",
  path: "/shop",
});

/** Rendered per request, so a shared filter link arrives already filtered. */
export const dynamic = "force-dynamic";

/** Closed while there is nothing to sell. */
export default function ShopPage() {
  if (products.length === 0) notFound();

  return (
    <>
      <PageHeader
        title="Tools and courses"
        intro="Made for our own films first, then tidied up for yours."
      />
      <FilterGrid
        label="Filter products by type"
        layout="list"
        options={Object.entries(productTypes).map(([value, { plural }]) => ({ value, label: plural }))}
        items={products.map((product) => ({
          id: product.slug,
          type: product.type,
          node: <ProductTicket product={product} heading="h2" />,
        }))}
      />
      <ClosingCall
        title="Need it done, not taught?"
        body="We also write and animate for other people."
        action="See our services"
        href="/services"
      />
    </>
  );
}
