import { restaurantSchema } from "./schema-constants";

export const giftCardSchema = {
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

    // ───────────────────────────────────────────────
    // 2. WebPage
    // ───────────────────────────────────────────────

    {
      "@type": "WebPage",
      "@id": "https://www.bleuprovencenaples.com/giftcard#webpage",
      url: "https://www.bleuprovencenaples.com/giftcard",
      name: "Bleu Provence | Gift Card",
      description:
        "Bleu Provence gift card capture the spirit of Provence with flexible digital and physical options for every celebration.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#website"
      },
      mainEntity: {
        "@id": "https://www.bleuprovencenaples.com/giftcard#product"
      },
      breadcrumb: {
        "@id": "https://www.bleuprovencenaples.com/giftcard#breadcrumb"
      }
    },


    // ══════════════════════════════════════════════
    //  3. RESTAURANT
    // ══════════════════════════════════════════════

    restaurantSchema,

    // ══════════════════════════════════════════════
    //  4. PRODUCT (Gift Card)
    // ══════════════════════════════════════════════

    {
      "@type": "Product",
      "@id": "https://www.bleuprovencenaples.com/giftcard#product",
      name: "Bleu Provence Gift Card",
      url: "https://www.bleuprovencenaples.com/giftcard",
      description:
        "Elegant digital or physical gift cards for an unforgettable dining experience at Bleu Provence, a refined French restaurant in Naples, Florida. Perfect for birthdays, anniversaries, and special occasions.",
      image: [
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/#gift-card-16x9",
          url: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-16x9.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-16x9.webp",
          width: 1900,
          height: 1069,
          caption: "Gift Card at Bleu Provence"
        },
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/#gift-card-4x3",
          url: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-4x3.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-4x3.webp",
          width: 1900,
          height: 1425,
          caption: "Gift Card at Bleu Provence"
        },
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/#gift-card-1x1",
          url: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-1x1.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-1x1.webp",
          width: 1200,
          height: 1200,
          caption: "Gift Card at Bleu Provence"
        }
      ],
      brand: {
        "@type": "Brand",
        name: "Bleu Provence"
      },
      category: "Restaurant Gift Card",
      sku: "BP-GIFTCARD",

      // ── Offers ──
      offers: {
        "@type": "AggregateOffer",
        "@id": "https://www.bleuprovencenaples.com/giftcard#offers",
        lowPrice: 5,
        highPrice: 500,
        priceCurrency: "USD",
        offerCount: 2,
        availability: "https://schema.org/InStock",
        seller: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        offers: [
          {
            "@type": "Offer",
            "@id": "https://www.bleuprovencenaples.com/giftcard#digital-offer",
            name: "Digital Gift Card",
            description:
              "Delivered instantly via email. Redeemable at Bleu Provence. No expiration date.",
            url: "https://order.toasttab.com/egiftcards/bleu-provence",
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              minPrice: 5,
              maxPrice: 500,
              description: "Choose any amount between $5 and $500"
            },
            availability: "https://schema.org/InStock"
          },
          {
            "@type": "Offer",
            "@id": "https://www.bleuprovencenaples.com/giftcard#physical-offer",
            name: "Physical Gift Card",
            description: "Available for purchase at Bleu Provence restaurant. No expiration date.",
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              minPrice: 5,
              maxPrice: 500,
              description: "Choose any amount between $5 and $500"
            },
            availability: "https://schema.org/InStoreOnly",
            availableAtOrFrom: {
              "@id": "https://www.bleuprovencenaples.com/#restaurant"
            }
          }
        ]
      },
      audience: {
        "@type": "PeopleAudience",
        audienceType: "Fine dining and French cuisine enthusiasts"
      },
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "Expiration",
          value: "No expiration date"
        },
        {
          "@type": "PropertyValue",
          name: "Delivery Method (Digital)",
          value: "Email delivery — instant"
        },
        {
          "@type": "PropertyValue",
          name: "Redeemable For",
          value: "Food, wine, and beverages at Bleu Provence restaurant"
        }
      ]
    },

    // ───────────────────────────────────────────────
    // 5. BreadcrumbList
    // ───────────────────────────────────────────────

    {
      "@type": "BreadcrumbList",
      "@id": "https://www.bleuprovencenaples.com/giftcard#breadcrumb",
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
          name: "Gift Cards",
          item: "https://www.bleuprovencenaples.com/giftcard"
        }
      ]
    }
  ]
};
