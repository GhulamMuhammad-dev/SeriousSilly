import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/JsonLd";
import { studio } from "@/content/studio";
import { barlow, dmMono, dmSans } from "@/lib/fonts";
import { absoluteUrl, siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "serioussilly. Storytelling and animation studio", template: "%s | serioussilly" },
  description: studio.description,
};

export const viewport: Viewport = { themeColor: "#fff3dd" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} ${dmSans.variable} ${dmMono.variable}`}>
      <body>
        <a
          href="#main"
          className="button sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:px-6 focus:py-3"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd
          data={{
            "@type": "Organization",
            "@id": absoluteUrl("/#organization"),
            name: studio.name,
            url: siteUrl,
            logo: absoluteUrl("/brand/serioussilly.svg"),
            slogan: studio.tagline,
            description: studio.description,
            email: studio.email,
            ...(studio.socials.length > 0 && { sameAs: studio.socials.map(({ href }) => href) }),
          }}
        />
      </body>
    </html>
  );
}
