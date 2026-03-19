export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": "https://www.bleuprovencenaples.com/#restaurant",
  name: "Bleu Provence",
  url: "https://www.bleuprovencenaples.com",
  telephone: "+12392618239",
  foundingDate: "1999-01-01",
  image:{
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/schema/hero.webp",
    width: 1024,
    height: 683
  },
  logo: {
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/schema/logo.webp",
    width: 748,
    height: 321
  },
  description: "Bleu Provence is a family-owned French bistro in Naples Florida, serving Provence cuisine, farm-to-table dishes, and more than 3,000 terroir wines.",
  slogan: "Provence cuisine, farm-to-table dishes, and more than 3,000 terroir wines.",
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
  servesCuisine: ["French", "Provençal", "French Bistro"],
  priceRange: "$$$",
  currenciesAccepted: "USD",
  paymentAccepted: "Cash, Credit Card",
  smokingAllowed: false,
  acceptsReservations: "https://resy.com/cities/naples-fl/venues/bleu-provence",
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://resy.com/cities/naples-fl/venues/bleu-provence",
      actionPlatform: [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform"
      ]
    }
  },
  menu: "https://www.bleuprovencenaples.com/menu",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Sunday",
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday"],
      opens: "17:00",
      closes: "21:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Friday",
        "https://schema.org/Saturday"
      ],
      opens: "17:00",
      closes: "22:00"
    }
  ],
  hasMap: "https://g.page/bleuprovencenaples",
  areaServed: {
    "@type": "City",
    name: "Naples"
  },
  founder: [
    {
      "@type": "Person",
      name: "Jacques Cariot",
      givenName: "Jacques",
      familyName: "Cariot",
      jobTitle: "Founder (retired)"
    },
    {
      "@type": "Person",
      name: "Lysielle Cariot",
      givenName: "Lysielle",
      familyName: "Cariot",
      jobTitle: "Chef and Founder (retired)"
    }
  ],
  employee: [
    {
      "@type": "Person",
      name: "Clément Cariot",
      givenName: "Clément",
      familyName: "Cariot",
      jobTitle: "Owner and Sommelier"
    },
    {
      "@type": "Person",
      name: "Kévin Cariot",
      givenName: "Kévin",
      familyName: "Cariot",
      jobTitle: "Owner"
    },
    {
      "@type": "Person",
      name: "Gaspard Toulouppe",
      givenName: "Gaspard",
      familyName: "Toulouppe",
      jobTitle: "Chef"
    }
  ],
  knowsAbout: [
    "Provençal cuisine",
    "French gastronomy",
    "Wine pairing",
    "Wine cellar"
  ],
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
  keywords: "French restaurant Naples FL, French bistro, fine dining, wine cellar, Provençal cuisine",
  sameAs: [
    "https://www.instagram.com/bleuprovencenaples",
    "https://www.facebook.com/bleuprovencenaples",
    "https://x.com/BleuProvenceUS",
    "https://www.linkedin.com/company/bleu-provence",
    "https://g.page/bleuprovencenaples",
    "https://www.tripadvisor.com/Restaurant_Review-g34467-d393152-Reviews-Bleu_Provence-Naples_Florida.html?m=69573",
    "https://www.yelp.com/biz/bleu-provence-naples"
  ]
};
