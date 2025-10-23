import { useMemo } from "react";
import { CONTACT_INFO } from "@/constants/contact";
import heroImage from "/client/assets/images/Bouillabaisse.jpg";


export const localBusinessSchema = useMemo(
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
        postalCode: "34102",
        addressCountry: "US",
      },
      url: "https://bleuprovencenaples.com",
      telephone: CONTACT_INFO.phoneFormatted,
      priceRange: "€€€",
      servesCuisine: ["French", "Provence", "Farm-to-table"],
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
      ], 
    }),
    [heroImage],
  );

  export const PHILOSOPHY_VALUES = [
    "Where Freshness Meets Excellence",
    "Seasonal Provence recipes",
    "Handcrafted sauces & desserts",
    "Sustainable sourcing",
  ] as const;