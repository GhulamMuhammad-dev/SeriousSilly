import { products } from "@/content/products";

export const mainNav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  ...(products.length > 0 ? [{ href: "/shop", label: "Shop" }] : []),
  { href: "/about", label: "About" },
];
