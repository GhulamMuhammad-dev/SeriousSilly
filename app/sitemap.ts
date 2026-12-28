import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { projects } from "@/content/projects";
import { absoluteUrl } from "@/lib/site";

/** Sample entries and draft legal pages are left out on purpose. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/work", "/services", ...(products.length > 0 ? ["/shop"] : []), "/about", "/contact"];
  const real = <T extends { sample?: boolean }>(items: T[]) => items.filter((item) => !item.sample);
  return [
    ...pages,
    ...real(projects).map(({ slug }) => `/work/${slug}`),
    ...real(products).map(({ slug }) => `/shop/${slug}`),
  ].map((path) => ({ url: absoluteUrl(path) }));
}
