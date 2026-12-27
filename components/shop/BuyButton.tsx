import type { Product } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";

/** Opens hosted checkout, or the contact form when there is no checkout link yet. */
export function BuyButton({ product, className = "" }: { product: Product; className?: string }) {
  if (!product.checkoutUrl) {
    return (
      <ButtonLink href={`/contact?product=${product.slug}`} className={className}>
        Ask about this<span className="sr-only"> ({product.title})</span>
      </ButtonLink>
    );
  }
  return (
    <ButtonLink href={product.checkoutUrl} icon="external" className={className}>
      {product.type === "course" ? "Get the course" : "Get the tool"}
      <span className="sr-only"> ({product.title}, opens checkout)</span>
    </ButtonLink>
  );
}
