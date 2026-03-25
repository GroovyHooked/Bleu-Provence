export const giftCardSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ══════════════════════════════════════════════
    //  1. RESTAURANT
    // ══════════════════════════════════════════════

    {
      "@type": "Restaurant",
      "@id": "https://www.bleuprovencenaples.com/#restaurant",
      name: "Bleu Provence",
      url: "https://www.bleuprovencenaples.com",
      telephone: "+12392618239",
      priceRange: "$$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1234 8th Street South",
        addressLocality: "Naples",
        addressRegion: "FL",
        postalCode: "34102",
        addressCountry: "US"
      },
      servesCuisine: [
        "French",
        "Provençal",
        "Mediterranean",
        "French Bistro"
      ],
      image:[ 
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-16x9#wine-room-16x9",
          url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-16x9.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-16x9.webp",
          width: 1600,
          height: 900,
          caption: "Wine Cellar at Bleu Provence"
        }, 
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-4x3#wine-room-4x3",
          url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-4x3.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-4x3.webp",
          width: 1600,
          height: 1200,
          caption: "Wine Cellar at Bleu Provence"
        }, 
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-1x1#wine-room-1x1",
          url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-1x1.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-1x1.webp",
          width: 1200,
          height: 1200,
          caption: "Wine Cellar at Bleu Provence"
        }
      ]  
    },

    // ══════════════════════════════════════════════
    //  2. PRODUCT (Gift Card)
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
          "@id": "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-16x9#gift-card-16x9",
          url: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-16x9.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-16x9.webp",
          width: 1900,
          height: 1069,
          caption: "Gift Card at Bleu Provence"
        },
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-4x3#gift-card-4x3",
          url: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-4x3.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-4x3.webp",
          width: 1900,
          height: 1425,
          caption: "Gift Card at Bleu Provence"
        },
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-1x1#gift-card-1x1",
          url: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-1x1.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/giftcard/gift-card-1x1.webp",
          width: 1200,
          height: 1200,
          caption: "Gift Card at Bleu Provence"
        }
      ],
      brand: {
        "@type": "Brand",
        name: "Bleu Provence",
        logo: {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/#logo",
          url: "https://www.bleuprovencenaples.com/images/schema/logo.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/logo.webp",
          width: 748,
          height: 321,
          caption: "Logo of Bleu Provence"
        }
      },
      category: "Restaurant Gift Card",
      sku: "BP-GIFTCARD",
      mpn: "BP-GIFTCARD-2025",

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
            availability: "https://schema.org/InStock",
            seller: {
              "@id": "https://www.bleuprovencenaples.com/#restaurant"
            },
            potentialAction: {
              "@type": "BuyAction",
              target: {
                "@type": "EntryPoint",
                urlTemplate:
                  "https://order.toasttab.com/egiftcards/bleu-provence",
                actionPlatform: [
                  "https://schema.org/DesktopWebPlatform",
                  "https://schema.org/MobileWebPlatform"
                ]
              }
            }
          },
          {
            "@type": "Offer",
            "@id": "https://www.bleuprovencenaples.com/giftcard#physical-offer",
            name: "Physical Gift Card",
            description:
              "Available for purchase at Bleu Provence restaurant. No expiration date.",
            url: "https://www.bleuprovencenaples.com/giftcard",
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
            },
            seller: {
              "@id": "https://www.bleuprovencenaples.com/#restaurant"
            }
          }
        ]
      },
      isFamilyFriendly: true,
      audience: {
        "@type": "PeopleAudience",
        suggestedMinAge: 18,
        audienceType: "Wine and fine dining enthusiasts"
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
    // 3. WebPage
    // ───────────────────────────────────────────────

    {
      "@type": "WebPage",
      "@id": "https://www.bleuprovencenaples.com/giftcard#webpage",
      url: "https://www.bleuprovencenaples.com/giftcard",
      name: "Gift Cards — Bleu Provence | French Restaurant Naples FL",
      description:
        "Purchase a digital or physical gift card for Bleu Provence, Naples' premier French restaurant. Amounts from $5 to $500. No expiration date.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#website"
      },
      about: {
        "@id": "https://www.bleuprovencenaples.com/giftcard#product"
      },
      mainEntity: {
        "@id": "https://www.bleuprovencenaples.com/giftcard#product"
      },
      breadcrumb: {
        "@id": "https://www.bleuprovencenaples.com/giftcard#breadcrumb"
      },
      potentialAction: {
        "@type": "ReadAction",
        target: "https://www.bleuprovencenaples.com/giftcard"
      }
    },

    // ───────────────────────────────────────────────
    // 4. BreadcrumbList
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
