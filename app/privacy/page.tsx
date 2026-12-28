import { LegalPage } from "@/components/LegalPage";
import { products } from "@/content/products";
import { studio } from "@/content/studio";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy (draft)",
  description: "How the serioussilly website handles personal information. Draft for legal review.",
  path: "/privacy",
  noindex: true,
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy"
      intro="This page explains what information the website collects, why, and what you can ask us to do with it."
      sections={[
        {
          heading: "What you send us",
          body: [
            "When you use the contact form we receive your name, email address, enquiry type, message and, if you choose one, a budget range. We use them to answer you. The form is delivered to our inbox by Google’s Gmail service.",
            "[To confirm: how long enquiries are kept, and the legal basis for keeping them.]",
          ],
        },
        {
          heading: "What we collect automatically",
          body: [
            "To stop spam, the contact form counts messages from each visitor for one hour. The count is stored against a scrambled version of your IP address.",
            "The website does not use analytics or advertising cookies. The bouncing ball on the home page saves your best score in your own browser and never sends it to us.",
            "[To confirm: the hosting provider and what its server logs contain.]",
          ],
        },
        ...(products.length > 0
          ? [
              {
                heading: "Buying tools and courses",
                body: [
                  "Purchases happen on our payment provider’s website, under its own privacy policy. We never see your card details.",
                  "[To add: the name of the payment provider and a link to its policy.]",
                ],
              },
            ]
          : []),
        {
          heading: "Your choices",
          body: [
            `You can ask what we hold about you, ask us to correct it, or ask us to delete it by writing to ${studio.email}.`,
            "[To add: the registered business name and address, and any rights that apply in the countries we serve.]",
          ],
        },
      ]}
    />
  );
}
