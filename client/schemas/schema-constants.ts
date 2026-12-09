export const SITE_URL = "https://www.bleuprovencenaples.com";

export const logoObject = {
  "@type": "ImageObject",
  "@id": `${SITE_URL}/#logo`,
  url: `${SITE_URL}/images/schema/logo.webp`,
  contentUrl: `${SITE_URL}/images/schema/logo.webp`,
  width: 748,
  height: 321,
  caption: "Bleu Provence logo",
};

export const heroImages = [
  {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#image-hero-16x9`,
    url: `${SITE_URL}/images/schema/hero/hero-16x9.webp`,
    contentUrl: `${SITE_URL}/images/schema/hero/hero-16x9.webp`,
    width: 1920,
    height: 1080,
    caption: "Provençal fish soup at Bleu Provence",
  },
  {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#image-hero-4x3`,
    url: `${SITE_URL}/images/schema/hero/hero-4x3.webp`,
    contentUrl: `${SITE_URL}/images/schema/hero/hero-4x3.webp`,
    width: 1706,
    height: 1280,
    caption: "Provençal fish soup at Bleu Provence",
  },
  {
    "@type": "ImageObject",
    "@id": `${SITE_URL}/#image-hero-1x1`,
    url: `${SITE_URL}/images/schema/hero/hero-1x1.webp`,
    contentUrl: `${SITE_URL}/images/schema/hero/hero-1x1.webp`,
    width: 1280,
    height: 1280,
    caption: "Provençal fish soup at Bleu Provence",
  },
];

export const restaurantAddress = {
  "@type": "PostalAddress",
  streetAddress: "1234 8th Street South",
  addressLocality: "Naples",
  addressRegion: "FL",
  postalCode: "34102",
  addressCountry: "US",
};

export const restaurantGeo = {
  "@type": "GeoCoordinates",
  latitude: 26.132396940238767,
  longitude: -81.79503659871115,
};

export const websiteRef = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Bleu Provence",
  alternateName: "Bleu Provence French Restaurant Naples",
  url: `${SITE_URL}/`,
  description:
    "Award-winning family-owned French Provençal restaurant and Wine Spectator Grand Award-winning cellar in Naples, Florida since 1999.",
  publisher: {
    "@id": `${SITE_URL}/#restaurant`,
  },
  inLanguage: "en-US",
};

export const authors = {
  lysielleCariot: {
    "@type": "Person",
    "@id": `${SITE_URL}/#lysielle-cariot`,
    name: "Lysielle Cariot",
    jobTitle: "Co-Founder",
    url: `${SITE_URL}/`,
    worksFor: {
      "@id": `${SITE_URL}/#restaurant`,
    },
  },
  jacquesCariot: {
    "@type": "Person",
    "@id": `${SITE_URL}/#jacques-cariot`,
    name: "Jacques Cariot",
    jobTitle: "Co-Founder",
    url: `${SITE_URL}/`,
    worksFor: {
      "@id": `${SITE_URL}/#restaurant`,
    },
  },
  gaspardToulouppe: {
    "@type": "Person",
    "@id": `${SITE_URL}/#gaspard-toulouppe`,
    name: "Gaspard Toulouppe",
    jobTitle: "Executive Chef",
    url: `${SITE_URL}/blog/meet-chef-gaspard-toulouppe`,
    worksFor: {
      "@id": `${SITE_URL}/#restaurant`,
    },
    sameAs: [
      "https://www.facebook.com/gaspard.toulouppe/",
      "https://www.instagram.com/chef_gaspard_13/",
    ],
  },
  clementCariot: {
    "@type": "Person",
    "@id": `${SITE_URL}/#clement-cariot`,
    name: "Clément Cariot",
    jobTitle: "Co-Owner & Advanced Sommelier",
    url: `${SITE_URL}/`,
    worksFor: {
      "@id": `${SITE_URL}/#restaurant`,
    },
    sameAs: [
      "https://www.instagram.com/clemcc/",
      "https://www.facebook.com/clement.cariot",
      "https://www.linkedin.com/in/clement-cariot-14869a2/",
      "https://delectable.com/@clementcariot",
    ],
  },
  kevinCariot: {
    "@type": "Person",
    "@id": `${SITE_URL}/#kevin-cariot`,
    name: "Kevin Cariot",
    jobTitle: "Co-Owner & General Manager",
    url: `${SITE_URL}/`,
    worksFor: {
      "@id": `${SITE_URL}/#restaurant`,
    },
    sameAs: [
      "https://www.facebook.com/fr3nchk",
      "https://www.instagram.com/fr3nchk/",
    ],
  },
  thomasCariot: {
    "@type": "Person",
    "@id": `${SITE_URL}/#thomas-cariot`,
    name: "Thomas Cariot",
    jobTitle: "Digital Marketing Manager",
    url: `${SITE_URL}/blog`,
    worksFor: {
      "@id": `${SITE_URL}/#restaurant`,
    },
    sameAs: [
      "https://www.facebook.com/thomas.cariot.1",
      "https://www.instagram.com/groovyhooked/",
      "https://www.linkedin.com/in/thomascariot/",
    ],
  },
} as const;

export const createBreadcrumbSchema = (
  id: string,
  items: Array<{ name: string; item: string }>
) => ({
  "@type": "BreadcrumbList",
  "@id": id,
  itemListElement: items.map((entry, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: entry.name,
    item: entry.item,
  })),
});

export const createWebPageSchema = ({
  url,
  name,
  description,
  mainEntityId,
  breadcrumbId,
  primaryImageId,
  type = "WebPage",
}: {
  url: string;
  name: string;
  description: string;
  mainEntityId: string;
  breadcrumbId: string;
  primaryImageId?: string;
  type?: string | string[];
}) => {
  const baseId = url.endsWith("/") ? url.slice(0, -1) : url;
  return {
    "@type": type,
    "@id": `${baseId}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    breadcrumb: {
      "@id": breadcrumbId,
    },
    ...(primaryImageId
      ? { primaryImageOfPage: { "@id": primaryImageId } }
      : {}),
    mainEntity: {
      "@id": mainEntityId,
    },
  };
};

export const restaurantSchema = {
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  name: "Bleu Provence",
  url: `${SITE_URL}/`,
  description:
    "Award-winning French restaurant in Naples, FL, serving refined Provençal cuisine with farm-to-table ingredients from Sanctuary Organic Farm. Wine Spectator Grand Award-winning cellar with 3,000+ references.",
  telephone: "+12392618239",
  email: "bleuprovencenaples@hotmail.com",
  foundingDate: "1999",
  founder: [
    { "@id": `${SITE_URL}/#jacques-cariot` },
    { "@id": `${SITE_URL}/#lysielle-cariot` },
  ],
  mainEntityOfPage: {
    "@id": `${SITE_URL}/#webpage`,
  },
  logo: logoObject,
  image: heroImages,
  address: restaurantAddress,
  geo: restaurantGeo,
  hasMap: "https://maps.google.com/?cid=12036804541527489034",
  areaServed: {
    "@type": "City",
    name: "Naples, FL",
    sameAs: "https://en.wikipedia.org/wiki/Naples,_Florida",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Sunday",
        "https://schema.org/Monday",
        "https://schema.org/Tuesday",
        "https://schema.org/Wednesday",
        "https://schema.org/Thursday",
      ],
      opens: "17:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "https://schema.org/Friday",
        "https://schema.org/Saturday",
      ],
      opens: "17:00",
      closes: "22:00",
    },
  ],
  servesCuisine: ["French", "Provençal", "Mediterranean"],
  hasMenu: `${SITE_URL}/menu`,
  acceptsReservations: "https://resy.com/cities/naples-fl/venues/bleu-provence",
  potentialAction: {
    "@type": "ReserveAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://resy.com/cities/naples-fl/venues/bleu-provence",
      actionPlatform: [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform",
      ],
    },
    result: {
      "@type": "FoodEstablishmentReservation",
      name: "Table Reservation at Bleu Provence",
    },
  },
  priceRange: "$$$",
  currenciesAccepted: "USD",
  paymentAccepted: "Cash, Credit Card",
  award: [
    "Wine Spectator Grand Award (2015–2026)",
    "Wine Spectator Best of Award of Excellence (2005–2014)",
  ],
  department: {
    "@type": ["Store", "LiquorStore"],
    "@id": `${SITE_URL}/#wine-shop`,
    name: "Bleu Provence Fine Wines",
    description:
      "Adjacent retail wine shop offering 3,000+ curated artisanal and organic wines from the Bleu Provence cellar.",
    url: "https://www.bleuprovencefinewines.com",
    priceRange: "$$$",
    parentOrganization: {
      "@id": `${SITE_URL}/#restaurant`,
    },
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#wine-shop-logo`,
      url: `${SITE_URL}/images/schema/BleuProvenceFineWinesLogo.jpg`,
      contentUrl: `${SITE_URL}/images/schema/BleuProvenceFineWinesLogo.jpg`,
      width: 565,
      height: 291,
      caption: "Bleu Provence Fine Wines Logo",
    },
    telephone: "+12392618239",
    image: [
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#wine-room-image-16x9`,
        url: `${SITE_URL}/images/schema/wine-room/wine-room-16x9.jpg`,
        contentUrl: `${SITE_URL}/images/schema/wine-room/wine-room-16x9.jpg`,
        width: 1600,
        height: 900,
        caption: "Wine Cellar at Bleu Provence",
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#wine-room-image-4x3`,
        url: `${SITE_URL}/images/schema/wine-room/wine-room-4x3.jpg`,
        contentUrl: `${SITE_URL}/images/schema/wine-room/wine-room-4x3.jpg`,
        width: 1600,
        height: 1200,
        caption: "Wine Cellar at Bleu Provence",
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#wine-room-image-1x1`,
        url: `${SITE_URL}/images/schema/wine-room/wine-room-1x1.jpg`,
        contentUrl: `${SITE_URL}/images/schema/wine-room/wine-room-1x1.jpg`,
        width: 1600,
        height: 1600,
        caption: "Wine Cellar at Bleu Provence",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "794 12th Avenue South",
      addressLocality: "Naples",
      addressRegion: "FL",
      postalCode: "34102",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.132531228988928,
      longitude: -81.7952474573374,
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
          "https://schema.org/Sunday",
        ],
        opens: "15:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "https://schema.org/Monday",
          "https://schema.org/Tuesday",
          "https://schema.org/Wednesday",
          "https://schema.org/Thursday",
          "https://schema.org/Friday",
          "https://schema.org/Saturday",
        ],
        opens: "09:00",
        closes: "12:00",
      },
    ],
    sameAs: [
      "https://www.instagram.com/bleuprovencefinewines/",
      "https://www.facebook.com/bleuprovencenaples",
      "https://x.com/BleuProvenceUS",
    ],
  },
  sameAs: [
    "https://www.instagram.com/bleuprovencenaples",
    "https://www.facebook.com/bleuprovencenaples",
    "https://x.com/BleuProvenceUS",
    "https://www.linkedin.com/company/bleu-provence",
    "https://g.page/bleuprovencenaples",
    "https://www.tripadvisor.com/Restaurant_Review-g34467-d393152-Reviews-Bleu_Provence-Naples_Florida.html",
    "https://www.yelp.com/biz/bleu-provence-naples",
  ],
};

export const restaurantRef = {
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  name: "Bleu Provence",
  url: `${SITE_URL}/`,
  telephone: "+12392618239",
  priceRange: "$$$",
  logo: logoObject,
  address: restaurantAddress,
  geo: restaurantGeo,
  servesCuisine: ["French", "Provençal", "Mediterranean"],
  image: heroImages,
};
