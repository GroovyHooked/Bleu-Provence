export const giftCardSchema = {
  "@context": "https://schema.org",
  "@graph": [

    {
      "@type": "Restaurant",
      "@id": "https://www.bleuprovencenaples.com/#restaurant",
      name: "Bleu Provence",
      url: "https://www.bleuprovencenaples.com",
      servesCuisine: ["French", "Provençal"],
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
      geo: {
        "@type": "GeoCoordinates",
        latitude: 26.1325,
        longitude: -81.7951
      },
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
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      category: "Restaurant Gift Card",
      sameAs: [
        "https://www.instagram.com/bleuprovencenaples",
        "https://www.facebook.com/bleuprovencenaples",
        "https://x.com/BleuProvenceUS",
        "https://www.linkedin.com/company/bleu-provence/posts/?feedView=all"
      ],
      hasMap: "https://g.page/bleuprovencenaples",
      areaServed: {
        "@type": "City",
        name: "Naples"
      },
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
            "@id": "https://www.bleuprovencenaples.com/#restaurant"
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
            "@id": "https://www.bleuprovencenaples.com/#restaurant"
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
        name: "Bleu Provence",
        url: "https://www.bleuprovencenaples.com"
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
