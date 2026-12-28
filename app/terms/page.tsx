import { LegalPage } from "@/components/LegalPage";
import { products } from "@/content/products";
import { studio } from "@/content/studio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Terms (draft)",
  description: "Terms for using the serioussilly website. Draft for legal review.",
  path: "/terms",
  noindex: true,
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms"
      intro="These terms cover the use of this website. Client projects are covered by their own signed agreements."
      sections={[
        {
          heading: "Using the website",
          body: [
            "You are welcome to browse, share links and play with the headline. Please do not try to break the site or misuse the contact form.",
          ],
        },
        ...(products.length > 0
          ? [
              {
                heading: "Tools and courses",
                body: [
                  "Each product page states its price, licence and requirements. Payment and delivery are handled by our payment provider, and its terms apply to the purchase.",
                  "[To confirm: licence terms, refund policy and support period.]",
                ],
              },
            ]
          : []),
        {
          heading: "Our work",
          body: [
            "The serioussilly name, logo, artwork and text belong to the studio unless a page says otherwise. Ask before reusing them.",
          ],
        },
        {
          heading: "Responsibility",
          body: [
            "We try to keep the website accurate and available, and we cannot promise that it always will be.",
            "[To add: limits of liability, governing law, registered business name and address.]",
          ],
        },
        { heading: "Questions", body: [`Write to ${studio.email}.`] },
      ]}
    />
  );
}
