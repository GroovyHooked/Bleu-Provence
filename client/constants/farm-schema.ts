import { businessSchema } from "./business-schema";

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
  telephone: businessSchema.telephone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Naples",
    postalCode: "34120",
    addressRegion: "FL",
    addressCountry: "US"
  },
  areaServed: businessSchema.areaServed,
  knowsAbout: ["Organic Farming", "Sustainable Agriculture"],
  parentOrganization: {
    "@type": "Restaurant",
    name: businessSchema.name,
    url: businessSchema.url,
    telephone: businessSchema.telephone,
    priceRange: businessSchema.priceRange,
    address: businessSchema.address,
    servesCuisine: businessSchema.servesCuisine,
    image: businessSchema.image
  }
};
