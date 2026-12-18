import { HOME_FAQ_ITEMS } from "@/data/home-faq";
import { PAGE_SEO } from "@/constants/seo";
import {
  SITE_URL,
  websiteRef,
  restaurantSchema,
  authors,
  createBreadcrumbSchema,
} from "./schema-constants";

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: PAGE_SEO.home.title,
      description: PAGE_SEO.home.description,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      primaryImageOfPage: {
        "@id": `${SITE_URL}/#image-hero-16x9`,
      },
      breadcrumb: {
        "@id": `${SITE_URL}/#breadcrumb`,
      },
      mainEntity: {
        "@id": `${SITE_URL}/#restaurant`,
      },
    },
    restaurantSchema,
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      url: `${SITE_URL}/#faq`,
      mainEntity: HOME_FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
    authors.jacquesCariot,
    authors.lysielleCariot,
    createBreadcrumbSchema(`${SITE_URL}/#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
    ]),
  ],
};
