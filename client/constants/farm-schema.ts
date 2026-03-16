export const farmSchema = {
  "@context": "https://schema.org",
  "@type": "Farm",
  name: "Sanctuary Organic Farm at Bleu Provence",
  description:
    "Discover our 65-acre farm in Corkscrew Swamp, where we grow organic produce for Bleu Provence using natural and sustainablefarming methods in harmony with nature.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Corkscrew Swamp",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: "Naples, FL",
  containedInPlace: {
    "@type": "Restaurant",
    name: "Bleu Provence",
    url: "https://www.bleuprovencenaples.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1234 8th Street South",
      addressLocality: "Naples, FL 34102",
      addressCountry: "US",
    },
    telephone: "(239) 261-8239",
  },
  url: "https://www.bleuprovencenaples.com/farm",
};
