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
      name: "Bleu Provence | French Restaurant Naples FL | Family-Owned Since 1999",
      description:
        "Experience authentic French cuisine at Bleu Provence in Naples, Florida. Family-owned since 1999, featuring Provence specialties, and 3,000+ wine selections.",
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
    authors.jacquesCariot,
    authors.lysielleCariot,
    createBreadcrumbSchema(`${SITE_URL}/#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
    ]),
  ],
};
