import { homeSchema } from "./business-schema";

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
          url: "https://www.bleuprovencenaples.com/images/schema/farm/famille_cariot_1x1.jpg",
          width: 1200,
          height: 1200,
          name: "The Cariot Family at the farm"
        },
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/farm/famille_cariot_4x3.jpg",
          width: 1200,
          height: 900,
          name: "The Cariot Family at the farm"
        },
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/farm/famille_cariot_16x9.jpg",
          width: 1200,
          height: 675,
          name: "The Cariot Family at the farm"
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
          value: "65 acres",
          unitCode: "ACR"
        },
        {
          "@type": "PropertyValue",
          name: "Farming Method",
          value: "Organic, sustainable, natural"
        },
        {
          "@type": "PropertyValue",
          name: "Public Access",
          value: "Private — not open to the public"
        }
      ],

      // ── What the farm produces ──
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Organic Vegetables",
            description: "Seasonal organic vegetables grown for Bleu Provence"
          },
          eligibleCustomerType: "Restaurant",
          offeredBy: {
            "@id": "https://www.bleuprovencenaples.com/farm#farm"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Fresh Fruits",
            description: "Seasonal organic fruits from Corkscrew Swamp"
          },
          eligibleCustomerType: "Restaurant",
          offeredBy: {
            "@id": "https://www.bleuprovencenaples.com/farm#farm"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Fresh Herbs",
            description: "Aromatic herbs — basil, thyme, rosemary, tarragon, and Provençal herbs"
          },
          eligibleCustomerType: "Restaurant",
          offeredBy: {
            "@id": "https://www.bleuprovencenaples.com/farm#farm"
          }
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: "Farm-Fresh Eggs",
            description: "Free-range organic eggs from the farm's own hens"
          },
          eligibleCustomerType: "Restaurant",
          offeredBy: {
            "@id": "https://www.bleuprovencenaples.com/farm#farm"
          }
        }
      ],

      // ── Relationship with the restaurant ──
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },

      // ── Keywords ──
      keywords: [
        "organic farm",
        "farm-to-table",
        "sustainable agriculture",
        "Corkscrew Swamp",
        "Naples Florida"
      ]
    },

    // ══════════════════════════════════════════════
    //  2. RESTAURANT
    // ══════════════════════════════════════════════
    {
      "@type": "Restaurant",
      "@id": "https://www.bleuprovencenaples.com/#restaurant",
      name: "Bleu Provence",
      url: "https://www.bleuprovencenaples.com",
      telephone: homeSchema["@graph"][2].telephone,
      priceRange: homeSchema["@graph"][2].priceRange,
      address: homeSchema["@graph"][2].address,
      servesCuisine: homeSchema["@graph"][2].servesCuisine,
      image: homeSchema["@graph"][1].image,
      
      // ── Link back: the restaurant sources from the farm ──
      supplier: {
        "@id": "https://www.bleuprovencenaples.com/farm#farm"
      }
    },

    // ══════════════════════════════════════════════
    //  3. WEBPAGE
    // ══════════════════════════════════════════════
    {
      "@type": "WebPage",
      "@id": "https://www.bleuprovencenaples.com/farm#webpage",
      url: "https://www.bleuprovencenaples.com/farm",
      name: "Sanctuary Organic Farm — Bleu Provence | Farm-to-Table Naples FL",
      description:
        "Discover Sanctuary Organic Farm, Bleu Provence's private 65-acre organic farm in Corkscrew Swamp, supplying fresh vegetables, fruits, herbs, and eggs to the restaurant.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#website"
      },
      about: {
        "@id": "https://www.bleuprovencenaples.com/farm#farm"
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
