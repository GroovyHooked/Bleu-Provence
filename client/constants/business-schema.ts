import { CONTACT_INFO } from "@/constants/contact";
import heroImage from "/client/assets/images/home/Bouillabaisse.jpg";

export const businessSchema =
  () => ({
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Bleu Provence",
    image: heroImage,
    description:
      "Bleu Provence is a family-owned French bistro in Naples Florida, serving Provence cuisine, farm-to-table dishes, and more than 3,000 terroir wines.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1234 8th street south",
      addressLocality: "Naples",
      addressRegion: "FL",
      postalCode: "34102",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.1325,
      longitude: -81.7951,
    },
    url: "https://bleuprovencenaples.com",
    telephone: CONTACT_INFO.phoneFormatted,
    priceRange: "€€€",
    servesCuisine: ["French", "Provence", "Farm-to-table"],
    acceptsReservations: true,
    menu: "https://bleuprovencenaples.com/menu",
    hasDelivery: false,
    hasTakeout: true,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "17:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday", "Saturday"],
        opens: "17:00",
        closes: "22:00",
      },
    ],
    sameAs: [
      "https://www.instagram.com/bleuprovencenaples",
      "https://www.facebook.com/bleuprovencenaples",
      "https://x.com/BleuProvenceUS",
      "https://www.linkedin.com/company/bleu-provence/posts/?feedView=all",
    ]
  })


export const PHILOSOPHY_VALUES = [
  "Where Freshness Meets Excellence",
  "Seasonal Provence recipes",
  "Handcrafted sauces & desserts",
  "Sustainable sourcing",
] as const;
