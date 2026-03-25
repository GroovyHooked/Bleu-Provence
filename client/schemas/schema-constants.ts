export const restaurantSchema = {
  "@type": "Restaurant",
  "@id": "https://www.bleuprovencenaples.com/#restaurant",
  name: "Bleu Provence",
  url: "https://www.bleuprovencenaples.com",
  telephone: "+12392618239",
  servesCuisine: [
    "French",
    "Provençal",
    "Mediterranean",
    "French Bistro"
  ],
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1234 8th Street South",
    addressLocality: "Naples",
    addressRegion: "FL",
    postalCode: "34102",
    addressCountry: "US"
  },
  image: [{
    "@type": "ImageObject",
    "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9#hero-image-16x9",
    url: "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9.webp",
    contentUrl: "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9.webp",
    width: 1920,
    height: 1080,
    caption: "Provencal fish soup"
  }, {
    "@type": "ImageObject",
    "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3#hero-image-4x3",
    url: "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3.webp",
    contentUrl: "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3.webp",
    width: 1706,
    height: 1280,
    caption: "Provencal fish soup"
  }, {
    "@type": "ImageObject",
    "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1#hero-image-1x1",
    url: "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1.webp",
    contentUrl: "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1.webp",
    width: 1280,
    height: 1280,
    caption: "Provencal fish soup"
  }],
};