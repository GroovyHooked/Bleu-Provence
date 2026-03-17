export const businessSchema =
  () => ({
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": "https://www.bleuprovencenaples.com/#restaurant",
    name: "Bleu Provence",
    image: ["https://www.bleuprovencenaples.com/images/schema/hero.webp"],
    logo: "https://www.bleuprovencenaples.com/images/schema/logo.webp",
    description:
      "Bleu Provence is a family-owned French bistro in Naples Florida, serving Provence cuisine, farm-to-table dishes, and more than 3,000 terroir wines.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1234 8th street south",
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
    areaServed: {
      "@type": "City",
      name: "Naples"
    },
    founder: [
      {
        "@type": "Person",
        name: "Jacques Cariot",
        jobTitle: "Co-Founder"
      },
      {
        "@type": "Person",
        name: "Lysielle Cariot",
        jobTitle: "Chef and Co-Founder"
      }
    ],
    knowsAbout: [
      "Provençal cuisine",
      "French gastronomy",
      "Wine pairing",
      "Wine cellar"
    ],
    url: "https://bleuprovencenaples.com",
    telephone: "+1-239-261-8239",
    priceRange: "$$$",
    paymentAccepted: "Cash, Credit Card",
    currenciesAccepted: "USD",
    servesCuisine: ["French", "Provençal", "French Bistro"],
    smokingAllowed: false,
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "ambiance",
        value: "Fine dining, elegant bistro"
      },
      {
        "@type": "PropertyValue",
        name: "service",
        value: "White tablecloth, sommelier, wine cellar"
      },
      {
        "@type": "PropertyValue",
        name: "cuisineStyle",
        value: "Farm-to-table"
      }
    ],
    acceptsReservations: true,
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://resy.com/cities/naples-fl/venues/bleu-provence"
      }
    },
    hasMenu: {
      "@type": "Menu",
      name: "Bleu Provence Menu",
      url: "https://bleuprovencenaples.com/menu"
    },
    menu: "https://www.bleuprovencenaples.com/menu",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Wine Cellar",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "French Terroir Wines"
        },
        {
          "@type": "OfferCatalog",
          name: "Provençal Rosés & Whites"
        },
        {
          "@type": "OfferCatalog",
          name: "Champagnes"
        },
        {
          "@type": "OfferCatalog",
          name: "Italian & Spanish Masterpieces"
        },
        {
          "@type": "OfferCatalog",
          name: "New World Discoveries"
        },
        {
          "@type": "OfferCatalog",
          name: "Sommelier Wine Pairings"
        },
        {
          "@type": "OfferCatalog",
          name: "Rare & Collectible Vintages"
        }
      ]
    },
    award: "Wine Spectator Grand Award",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "17:00",
        closes: "21:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday", "Saturday"],
        opens: "17:00",
        closes: "22:00"
      }
    ],
    keywords: "French restaurant Naples FL, French bistro,fine dining, wine cellar, Provençal cuisine",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 4.6,
      reviewCount: 698
    },
    review: [
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Susan Marchetti"
        },
        datePublished: "2026-03-11",
        reviewRating: {
          "@type": "Rating",
          ratingValue: 5
        },
        reviewBody: "What a jewel of a restaurant with absolutely delicious food, charming atmosphere and great service. We sat on the porch and recommend it for quieter atmosphere to foster conversation. Valet parking was a plus."
      },
      {
        "@type": "Review",
        author: {
          "@type": "Person",
          name: "Rob R"
        },
        datePublished: "2026-03-10",
        reviewRating: {
          "@type": "Rating",
          ratingValue: 5
        },
        reviewBody: "Excellent French Restaurant! We had the Mediterranean Sea Bass, filet mignon, and shrimp. Our waiter Dana was very personable and very attentive! The crème brûlée was great! Nice to walk around the city dock after dinner."
      }
    ],
    hasMap: "https://g.page/bleuprovencenaples",
    sameAs: [
      "https://www.instagram.com/bleuprovencenaples",
      "https://www.facebook.com/bleuprovencenaples",
      "https://x.com/BleuProvenceUS",
      "https://www.linkedin.com/company/bleu-provence/posts/?feedView=all",
    ]
  })
