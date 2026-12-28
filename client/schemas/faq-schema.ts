import faqItems from "@/data/faq.json";
import { PAGE_SEO } from "@/constants/seo";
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
    {
      "@type": "ImageObject",
      "@id": `${FAQ_URL}#primaryimage`,
      url: `${SITE_URL}${PAGE_SEO.faq.ogImage}`,
      contentUrl: `${SITE_URL}${PAGE_SEO.faq.ogImage}`,
      width: PAGE_SEO.faq.ogImageWidth,
      height: PAGE_SEO.faq.ogImageHeight,
      caption: PAGE_SEO.faq.ogImageAlt,
    },
    createBreadcrumbSchema(`${FAQ_URL}#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "FAQ", item: FAQ_URL },
    ]),
    {
      "@type": "FAQPage",
      "@id": `${FAQ_URL}#webpage`,
      url: FAQ_URL,
      name: PAGE_SEO.faq.title,
      description: PAGE_SEO.faq.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#restaurant`,
      },
      primaryImageOfPage: {
        "@id": `${FAQ_URL}#primaryimage`,
      },
      image: {
        "@id": `${FAQ_URL}#primaryimage`,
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
