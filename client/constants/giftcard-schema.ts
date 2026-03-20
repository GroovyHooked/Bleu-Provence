import { businessSchema } from "./business-schema";

export const giftCardSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Restaurant",
      "@id": businessSchema["@id"],
      name: businessSchema.name,
      image: businessSchema.image,
      url: businessSchema.url,
      servesCuisine: businessSchema.servesCuisine,
      telephone: businessSchema.telephone,
      priceRange: businessSchema.priceRange,
      address: businessSchema.address,
      geo: businessSchema.geo,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Bleu Provence Gift Cards",
        itemListElement: {
          "@id": "https://www.bleuprovencenaples.com/giftcard#product"
        }
      }
    },
    {
      "@type": "Product",
      "@id": "https://www.bleuprovencenaples.com/giftcard#product",
      name: "Bleu Provence Gift Card",
      url: "https://www.bleuprovencenaples.com/giftcard",
      image: {
        "@type": "ImageObject",
        url: "https://www.bleuprovencenaples.com/images/schema/gift-card.webp",
        width: 356,
        height: 307
      },
      description: "Elegant digital or physical gift cards for an unforgettable dining experience at Bleu Provence, a refined French restaurant in Naples, Florida. Perfect for birthdays, anniversaries, and special occasions.",
      brand: {
        "@type": "Brand",
        name: businessSchema.name,
        logo: businessSchema.logo
      },
      category: "Restaurant Gift Card",
       offers: {
        "@type": "AggregateOffer",
        "@id": "https://www.bleuprovencenaples.com/giftcard#offers",
        lowPrice: "5",
        highPrice: "500",
        priceCurrency: "USD",
        offerCount: 2,
        offers: [
          {
            "@type": "Offer",
            "@id": "https://www.bleuprovencenaples.com/giftcard#digital-offer",
            name: "Digital Gift Card",
            description: "Delivered instantly via email. Redeemable at Bleu Provence. No expiration date.",
            url: "https://order.toasttab.com/egiftcards/bleu-provence",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            eligibleRegion: {
              "@type": "Country",
              name: "United States"
            },
            seller: {
              "@type": "Organization",
              "@id": "https://www.bleuprovencenaples.com/#restaurant"
            }
          },
          {
            "@type": "Offer",
            "@id": "https://www.bleuprovencenaples.com/giftcard#physical-offer",
            name: "Physical Gift Card",
            description: "Available for purchase at Bleu Provence restaurant. No expiration date.",
            url: "https://www.bleuprovencenaples.com/giftcard",
            priceCurrency: "USD",
            availability: "https://schema.org/InStoreOnly",
            seller: {
              "@type": "Organization",
              "@id": "https://www.bleuprovencenaples.com/#restaurant"
            }
          }
        ]
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.bleuprovencenaples.com/giftcard#webpage",
      url: "https://www.bleuprovencenaples.com/giftcard",
      name: "Bleu Provence Gift Cards",
      isPartOf: {
        "@type": "WebSite",
        name: businessSchema.name,
        url: businessSchema.url
      },
      about: {
        "@id": "https://www.bleuprovencenaples.com/giftcard#product"
      },
      mainEntity: {
        "@id": "https://www.bleuprovencenaples.com/giftcard#product"
      },
      breadcrumb: {
        "@type": "BreadcrumbList",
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
    }
  ]
};
