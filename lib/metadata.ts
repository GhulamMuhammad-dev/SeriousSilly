import type { Metadata } from "next";
import { studio } from "@/content/studio";

type PageMetadata = {
  title: string;
  description: string;
  path: string;
  /** Placeholder and draft pages stay out of search results. */
  noindex?: boolean;
  /** Set when the route has its own opengraph-image file. */
  hasOwnImage?: boolean;
};

const defaultImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "serioussilly. We tune the bounce.",
};

export function pageMetadata({ title, description, path, noindex, hasOwnImage }: PageMetadata): Metadata {
  // The key must be absent, not undefined, for the route's own image file to be used.
  const image = hasOwnImage ? {} : { images: [defaultImage] };
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: { type: "website", siteName: studio.name, title, description, url: path, ...image },
    twitter: { card: "summary_large_image", title, description, ...image },
  };
}
