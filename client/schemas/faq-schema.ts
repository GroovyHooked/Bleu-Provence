import faqItems from "@/data/faq.json";
import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  createBreadcrumbSchema,
} from "./schema-constants";

const FAQ_URL = `${SITE_URL}/faq`;

export const faqSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    createBreadcrumbSchema(`${FAQ_URL}#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "FAQ", item: FAQ_URL },
    ]),
    {
      "@type": "FAQPage",
      "@id": `${FAQ_URL}#webpage`,
      url: FAQ_URL,
      name: "Frequently Asked Questions | Bleu Provence Naples",
      description:
        "Find answers to common questions about dinner hours, reservations, early dining specials, our award-winning wine list, dietary options, takeout, and accessibility at Bleu Provence in Naples, FL.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#restaurant`,
      },
      breadcrumb: {
        "@id": `${FAQ_URL}#breadcrumb`,
      },
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        "@id": `${FAQ_URL}#${item.id}`,
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};
