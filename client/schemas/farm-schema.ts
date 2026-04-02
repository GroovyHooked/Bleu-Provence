import { restaurantSchema } from "./schema-constants";

export const farmSchema = {
  "@context": "https://schema.org",
  "@graph": [

    // ══════════════════════════════════════════════
    //  1. THE FARM
    // ══════════════════════════════════════════════
    {
      "@type": "Place",
      "@id": "https://www.bleuprovencenaples.com/farm#farm",
      additionalType: "https://www.wikidata.org/wiki/Q131596",
      name: "Sanctuary Organic Farm",
      url: "https://www.bleuprovencenaples.com/farm",
      description:
        "A 65-acre organic farm in Corkscrew Swamp, Florida, cultivating fresh vegetables, fruits, herbs, and eggs exclusively for Bleu Provence restaurant. The farm follows natural and sustainable farming methods in harmony with the surrounding ecosystem.",
      image: [
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/farm#famille_cariot_16x9",
          url: "https://www.bleuprovencenaples.com/images/schema/farm/famille_cariot_16x9.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/farm/famille_cariot_16x9.jpg",
          width: 1200,
          height: 675,
          caption: "The Cariot Family at the farm"
        },
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/farm#famille_cariot_4x3",
          url: "https://www.bleuprovencenaples.com/images/schema/farm/famille_cariot_4x3.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/farm/famille_cariot_4x3.jpg",
          width: 1200,
          height: 900,
          caption: "The Cariot Family at the farm"
        },
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/farm#famille_cariot_1x1",
          url: "https://www.bleuprovencenaples.com/images/schema/farm/famille_cariot_1x1.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/farm/famille_cariot_1x1.jpg",
          width: 1200,
          height: 1200,
          caption: "The Cariot Family at the farm"
        }
      ],

      // ── Location ──
      address: {
        "@type": "PostalAddress",
        addressLocality: "Naples",
        addressRegion: "FL",
        postalCode: "34120",
        addressCountry: "US"
      },

      // ── Farm Size ──
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "Farm Size",
          value: 65,
          unitCode: "ACR",
          unitText: "acres"
        },
        {
          "@type": "PropertyValue",
          name: "Farming Method",
          value: "Organic, sustainable, natural"
        },
        {
          "@type": "PropertyValue",
          name: "Produce",
          value: "Organic Vegetables, Fresh Fruits, Fresh Herbs (basil, thyme, rosemary), and Free-range Farm-Fresh Eggs grown exclusively for Bleu Provence restaurant"
        },
        {
          "@type": "PropertyValue",
          name: "Operated By",
          value: "Bleu Provence Restaurant"
        }
      ]
    },

    // ══════════════════════════════════════════════
    //  2. RESTAURANT
    // ══════════════════════════════════════════════
    restaurantSchema,

    // ══════════════════════════════════════════════
    //  3. WEBPAGE
    // ══════════════════════════════════════════════
    {
      "@type": "WebPage",
      "@id": "https://www.bleuprovencenaples.com/farm#webpage",
      url: "https://www.bleuprovencenaples.com/farm",
      name: "Our Farm | Bleu Provence | Sustainable Agriculture",
      description:
        "Discover our 65-acre farm in Corkscrew Swamp, where we grow organic produce for Bleu Provence using natural farming methods in harmony with nature.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#website",
        url: "https://www.bleuprovencenaples.com"
      },
      mainEntity: {
        "@id": "https://www.bleuprovencenaples.com/farm#farm"
      },
      breadcrumb: {
        "@id": "https://www.bleuprovencenaples.com/farm#breadcrumb"
      }
    },

    // ══════════════════════════════════════════════
    //  4. BREADCRUMB
    // ══════════════════════════════════════════════
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.bleuprovencenaples.com/farm#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.bleuprovencenaples.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Our Farm",
          item: "https://www.bleuprovencenaples.com/farm"
        }
      ]
    }
  ]
};
