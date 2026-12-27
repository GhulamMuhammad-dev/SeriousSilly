import { EmptyState } from "@/components/EmptyState";
import { FilterGrid } from "@/components/FilterGrid";
import { ClosingCall } from "@/components/layout/ClosingCall";
import { ProductTicket } from "@/components/shop/ProductTicket";
import { PageHeader } from "@/components/ui/PageHeader";
import { products, productTypes } from "@/content/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Shop",
  description: "Tools and courses for people who make games, from the serioussilly studio.",
  path: "/shop",
});

/** Rendered per request, so a shared filter link arrives already filtered. */
export const dynamic = "force-dynamic";

export default function ShopPage() {
  return (
    <>
      <PageHeader
        title="Tools and courses"
        intro="Made for our own games first, then tidied up for yours."
      />
      {products.length > 0 ? (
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
      ) : (
        <EmptyState
          title="The shelves are empty"
          body="We’re still packing the first tools and courses. Tell us what you’d find useful."
          action="Suggest a tool"
        />
      )}
      <ClosingCall
        title="Need it done, not taught?"
        body="We also join teams and tune the game with you."
        action="See our services"
        href="/services"
      />
    </>
  );
}
