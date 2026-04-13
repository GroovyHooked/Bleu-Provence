export const restaurantSchema =  {
  "@type": "Restaurant",
  "@id": "https://www.bleuprovencenaples.com/#restaurant",
  name: "Bleu Provence",
  url: "https://www.bleuprovencenaples.com",
  description: "Award-winning French restaurant in Naples, FL, serving refined Provençal cuisine with farm-to-table ingredients from Sanctuary Organic Farm. Wine Spectator Grand Award-winning cellar with 3,000+ references.",
  telephone: "+12392618239",

  mainEntityOfPage: { 
    "@id": "https://www.bleuprovencenaples.com/#webpage"
  },

  logo: {
    "@type": "ImageObject",
    "@id": "https://www.bleuprovencenaples.com/#logo",
    url: "https://www.bleuprovencenaples.com/images/schema/logo.webp",
    width: 748,
    height: 321,
    caption: "Bleu Provence logo"
  },

  image: [
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/#image-hero-16x9",
      url: "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9.webp",
      width: 1920,
      height: 1080,
      caption: "Provencal fish soup"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/#image-hero-4x3",
      url: "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3.webp",
      width: 1706,
      height: 1280,
      caption: "Provencal fish soup"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/#image-hero-1x1",
      url: "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1.webp",
      width: 1280,
      height: 1280,
      caption: "Provencal fish soup"
    }
  ],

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
    latitude: 26.132396940238767,
    longitude: -81.79503659871115
  },

  hasMap: "https://maps.google.com/?cid=12036804541527489034",

  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Sunday",
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday"
      ],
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

  servesCuisine: ["French", "Provençal", "Mediterranean"],

  hasMenu: "https://www.bleuprovencenaples.com/menu",

  acceptsReservations: "https://resy.com/cities/naples-fl/venues/bleu-provence",

  priceRange: "$$$",
  paymentAccepted: "Cash, Credit Card",

  award: [
    "Wine Spectator Grand Award (2015–2025)",
    "Wine Spectator Best of Award of Excellence (2005–2014)"
  ],

  department: {
    "@type": "Store",
    name: "Bleu Provence Fine Wines",
    description: "Adjacent retail wine shop offering 3,000+ curated artisanal and organic wines from the Bleu Provence cellar.",
    url: "https://www.bleuprovencefinewines.com",

    logo: {
      "@type": "ImageObject",
      url: "https://www.bleuprovencenaples.com/images/schema/BleuProvenceFineWinesLogo.jpg",
      width: 565,
      height: 291,
      caption: "Bleu Provence Fine Wines Logo"
    },

    telephone: "+12392618239",

    image:[ 
      {
        "@type": "ImageObject",
        "@id": "https://www.bleuprovencenaples.com/#wine-room-image-16x9",
        url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-16x9.webp",
        width: 1600,
        height: 900,
        caption: "Wine Cellar at Bleu Provence"
      }, 
      {
        "@type": "ImageObject",
        "@id": "https://www.bleuprovencenaples.com/#wine-room-image-4x3",
        url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-4x3.webp",
        width: 1600,
        height: 1200,
        caption: "Wine Cellar at Bleu Provence"
      }, 
      {
        "@type": "ImageObject",
        "@id": "https://www.bleuprovencenaples.com/#wine-room-image-1x1",
        url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-1x1.webp",
        width: 1200,
        height: 1200,
        caption: "Wine Cellar at Bleu Provence"
      }
    ],

    address: {
      "@type": "PostalAddress",
      streetAddress: "794 12th Avenue South",
      addressLocality: "Naples",
      addressRegion: "FL",
      postalCode: "34102",
      addressCountry: "US"
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.132531228988928,
      longitude: -81.7952474573374
    },

    hasMap: "https://www.google.com/maps?cid=17333793078568203422",

    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "https://schema.org/Monday",
          "https://schema.org/Tuesday",
          "https://schema.org/Wednesday",
          "https://schema.org/Thursday",
          "https://schema.org/Friday",
          "https://schema.org/Saturday",
          "https://schema.org/Sunday"
        ],
        opens: "15:00",
        closes: "21:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "https://schema.org/Monday",
          "https://schema.org/Tuesday",
          "https://schema.org/Wednesday",
          "https://schema.org/Thursday",
          "https://schema.org/Friday",
          "https://schema.org/Saturday"
        ],
        opens: "09:00",
        closes: "12:00"
      }
    ],
    sameAs: [
      "https://www.instagram.com/bleuprovencefinewines/",
      "https://www.facebook.com/bleuprovencenaples",
      "https://x.com/BleuProvenceUS"
    ]
  },

  sameAs: [
    "https://www.instagram.com/bleuprovencenaples",
    "https://www.facebook.com/bleuprovencenaples",
    "https://x.com/BleuProvenceUS",
    "https://www.linkedin.com/company/bleu-provence",
    "https://g.page/bleuprovencenaples",
    "https://www.tripadvisor.com/Restaurant_Review-g34467-d393152-Reviews-Bleu_Provence-Naples_Florida.html",
    "https://www.yelp.com/biz/bleu-provence-naples"
  ]
}

export const restaurantRef = {
  "@type": "Restaurant",
  "@id": "https://www.bleuprovencenaples.com/#restaurant",
  name: "Bleu Provence",
  url: "https://www.bleuprovencenaples.com",
  telephone: "+12392618239",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "794 12th Avenue South",
    addressLocality: "Naples",
    addressRegion: "FL",
    postalCode: "34102",
    addressCountry: "US"
  },
  servesCuisine: "French, Provençal, Mediterranean",
  image: [
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/#image-hero-16x9",
      url: "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9.webp",
      width: 1920,
      height: 1080,
      caption: "Provencal fish soup"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/#image-hero-4x3",
      "url": "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3.webp",
      "width": 1706,
      "height": 1280,
      "caption": "Provencal fish soup"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/#image-hero-1x1",
      "url": "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1.webp",
      "width": 1280,
      "height": 1280,
      "caption": "Provencal fish soup"
    }
  ]
};
