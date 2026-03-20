import { homeSchema } from "./business-schema";

export const farmSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.bleuprovencenaples.com/farm/#farm",
  name: "Sanctuary Organic Farm at Bleu Provence",
  description: "Discover our 65-acre farm in Corkscrew Swamp, where we grow organic produce for Bleu Provence using natural and sustainable farming methods in harmony with nature.",
  url: "https://www.bleuprovencenaples.com/farm",
  image: {
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/schema/farm-hero.webp",
    width: 1024,
    height: 683
  },
  telephone: homeSchema[1].telephone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Naples",
    postalCode: "34120",
    addressRegion: "FL",
    addressCountry: "US"
  },
  areaServed: homeSchema[1].areaServed,
  knowsAbout: ["Organic Farming", "Sustainable Agriculture"],
  parentOrganization: {
    "@type": "Restaurant",
    name: homeSchema[1].name,
    url: homeSchema[1].url,
    telephone: homeSchema[1].telephone,
    priceRange: homeSchema[1].priceRange,
    address: homeSchema[1].address,
    servesCuisine: homeSchema[1].servesCuisine,
    image: homeSchema[1].image
  }
};
