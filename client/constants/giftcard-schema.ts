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
      image: ["https://www.bleuprovencenaples.com/images/schema/gift-card.webp"],
      description: "Elegant digital or physical gift cards for an unforgettable dining experience at Bleu Provence, a refined French restaurant in Naples, Florida. Perfect for birthdays, anniversaries, and special occasions.",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: 4.6,
        reviewCount: 698
      },
      brand: {
        "@type": "Brand",
        "@id": "https://www.bleuprovencenaples.com/#restaurant",
        name: businessSchema.name,
        aggregateRating: businessSchema.aggregateRating,
        logo: businessSchema.logo,
        review: businessSchema.review,
        slogan: businessSchema.slogan,
        
      },
      category: "Restaurant Gift Card",
      sameAs:businessSchema.sameAs,
      hasMap: businessSchema.hasMap,
      areaServed: businessSchema.areaServed,
      offers: [
        {
          "@type": "Offer",
          "@id": "https://www.bleuprovencenaples.com/giftcard#digital-offer",
          name: "Digital Gift Card",
          url: "https://order.toasttab.com/egiftcards/bleu-provence",
          priceCurrency: "USD",
          price: "5",
          availability: "https://schema.org/InStock",
          eligibleRegion: {
            "@type": "Country",
            name: "United States"
          },
          seller: {
            "@type": "Organization",
            "@id": "https://www.bleuprovencenaples.com/#restaurant"
          },
          priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "USD",
            price: "5",
            minPrice: "5",
            maxPrice: "500"
          }
        },
        {
          "@type": "Offer",
          "@id": "https://www.bleuprovencenaples.com/giftcard#physical-offer",
          name: "Physical Gift Card",
          url: "https://www.bleuprovencenaples.com/giftcard",
          priceCurrency: "USD",
          price: "5",
          availability: "https://schema.org/InStoreOnly",
          seller: {
            "@type": "Organization",
            "@id": "https://www.bleuprovencenaples.com/#restaurant"
          },
           priceSpecification: {
            "@type": "PriceSpecification",
            priceCurrency: "USD",
            price: "5",
            minPrice: "5",
            maxPrice: "500"
          }
        }
      ]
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
      }
    }

  ]
};
