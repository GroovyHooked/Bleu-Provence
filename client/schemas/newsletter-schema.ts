import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "./schema-constants";

const NEWSLETTER_URL = `${SITE_URL}/newsletter`;

export const newsletterSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    createWebPageSchema({
      url: NEWSLETTER_URL,
      name: "Newsletter Subscription | Bleu Provence",
      description:
        "Subscribe to the Bleu Provence newsletter for the latest news, special offers, and information about our French restaurant and wine retail store.",
      mainEntityId: `${SITE_URL}/#restaurant`,
      breadcrumbId: `${NEWSLETTER_URL}#breadcrumb`,
      primaryImageId: `${SITE_URL}/#image-hero-16x9`,
    }),
    createBreadcrumbSchema(`${NEWSLETTER_URL}#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "Newsletter", item: NEWSLETTER_URL },
    ]),
  ],
};
