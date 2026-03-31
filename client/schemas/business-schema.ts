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
      name: "Bleu Provence - Fine Dining Restaurant in Naples, FL",
      description: "Bleu Provence offers authentic French cuisine, an award-winning wine cellar, and private event spaces in the heart of Naples, Florida.",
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
    restaurantSchema
  ]
}