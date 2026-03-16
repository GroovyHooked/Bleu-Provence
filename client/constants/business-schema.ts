import { CONTACT_INFO } from "@/constants/contact";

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
    telephone: CONTACT_INFO.phoneFormatted,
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
    hasTakeout: true,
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
    sameAs: [
      "https://www.instagram.com/bleuprovencenaples",
      "https://www.facebook.com/bleuprovencenaples",
      "https://x.com/BleuProvenceUS",
      "https://www.linkedin.com/company/bleu-provence/posts/?feedView=all",
    ]
  })

  const FAQSchema = () => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Bleu Provence?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Bleu Provence is a family-owned French bistro in Naples, Florida, serving authentic Provençal cuisine, farm-to-table dishes, and more than 3,000 terroir wines."
        }
      },
      {
        "@type": "Question",
        name: "Where is Bleu Provence located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Bleu Provence is located at 1234 8th street south, Naples, FL 34102."
        }
      },
      {
        "@type": "Question",
        name: "Does Bleu Provence accept reservations?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, reservations can be made through Resy."
        }
      },
      {
        "@type": "Question",
        name: "What type of cuisine does Bleu Provence serve?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Authentic Provençal cuisine from our 65-acre organic farm, featuring traditional French bistro dishes made with fresh, seasonal ingredients and sun-ripened Provençal flavors."
        }
      },
      {
        "@type": "Question",
        name: "Does Bleu Provence have its own farm?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, our 65-acre organic farm in Corkscrew Swamp supplies fresh produce grown without chemicals or pesticides, following natural lunar cycles for optimal flavor and freshness."
        }
      },
      {
        "@type": "Question",
        name: "Does Bleu Provence have a wine cellar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Bleu Provence features an award-winning wine cellar with over 3,000 bottles."
        }
      }
    ]
  })

export const PHILOSOPHY_VALUES = [
  "Where Freshness Meets Excellence",
  "Seasonal Provence recipes",
  "Handcrafted sauces & desserts",
  "Sustainable sourcing",
] as const;
