import { restaurantSchema } from "./schema-constants";

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [

    // ─────────────────────────────────────────
    // 1. WebSite
    // ─────────────────────────────────────────
    {
      "@type": "WebSite",
      "@id": "https://www.bleuprovencenaples.com/#website",
      name: "Bleu Provence",
      url: "https://www.bleuprovencenaples.com",
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      inLanguage: "en-US"
    },

    // ─────────────────────────────────────────
    // 2. WebPage
    // ─────────────────────────────────────────
    {
      "@type": "WebPage",
      "@id": "https://www.bleuprovencenaples.com/#webpage",
      url: "https://www.bleuprovencenaples.com",
      name: "Bleu Provence | French Restaurant Naples FL | Family-Owned Since 1999",
      description: "Experience authentic French cuisine at Bleu Provence in Naples, Florida. Family-owned since 1999, featuring Provence specialties, and 3,000+ wine selections.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#website"
      },
      mainEntity: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      }
    },

    // ─────────────────────────────────────────
    // 3. Restaurant
    // ─────────────────────────────────────────
    restaurantSchema,

    // ─────────────────────────────────────────
    // 4. BreadcrumbList
    // ─────────────────────────────────────────
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.bleuprovencenaples.com/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.bleuprovencenaples.com"
        }
      ]
    }
  ]
}