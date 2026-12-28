import type { Product, ProductType } from "./types";

export const productTypes: Record<ProductType, { label: string; plural: string }> = {
  tool: { label: "Tool", plural: "Tools" },
  course: { label: "Course", plural: "Courses" },
};

/**
 * The studio sells nothing online today. While this list is empty the shop is
 * closed: no menu link, no home page section, no page.
 *
 * Add a product here and all of it comes back. Set `checkoutUrl` to a Gumroad,
 * Lemon Squeezy or Stripe link to switch on the buy button.
 */
export const products: Product[] = [];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
