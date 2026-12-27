import { getProduct, products, productTypes } from "@/content/products";
import { ogSize, posterImage } from "@/lib/og-image";

export const alt = "Product poster by serioussilly";
export const size = ogSize;
export const contentType = "image/png";
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  return posterImage({
    title: product?.title ?? "Shop",
    meta: product ? productTypes[product.type].label : "Shop",
    field: product?.field ?? "tangerine",
  });
}
