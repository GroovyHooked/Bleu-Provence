export const farmSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.bleuprovencenaples.com/farm/#farm",
  name: "Sanctuary Organic Farm at Bleu Provence",
  description: "Discover our 65-acre farm in Corkscrew Swamp, where we grow organic produce for Bleu Provence using natural and sustainable farming methods in harmony with nature.",
  url: "https://www.bleuprovencenaples.com/farm",
  image: ["https://www.bleuprovencenaples.com/images/schema/farm-hero.webp"],
  telephone: "+12392618239",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sanctuary Rd W",
    addressLocality: "Naples",
    addressRegion: "FL",
    addressCountry: "US"
  },
  areaServed: {
    "@type": "City",
    name: "Naples"
  },
  knowsAbout: ["Organic Farming", "Sustainable Agriculture"],
  parentOrganization: {
    "@type": "Restaurant",
    name: "Bleu Provence",
    url: "https://www.bleuprovencenaples.com"
  },
  sameAs: [
    "https://www.instagram.com/bleuprovencenaples",
    "https://www.facebook.com/bleuprovencenaples",
    "https://x.com/BleuProvenceUS",
    "https://www.linkedin.com/company/bleu-provence/posts/?feedView=all"
  ]
};
