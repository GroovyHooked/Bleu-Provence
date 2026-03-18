import { businessSchema } from "./business-schema";

export const blogSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.bleuprovencenaples.com/blog#blog",
  url: "https://www.bleuprovencenaples.com/blog",
  headline: "Blog & Events - Bleu Provence Naples",
  description: "Discover the latest news, exclusive events, and expert wine tips from Bleu Provence in Naples, FL.",
  publisher: {
    "@type": "Restaurant",
    name: businessSchema.name,
    image: businessSchema.image,
    url: businessSchema.url,
    telephone: businessSchema.telephone,
    address: businessSchema.address,
    priceRange: businessSchema.priceRange,
    servesCuisine: businessSchema.servesCuisine,
  },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Event",
          name: "Chef Gaspard’s Signature Dover Sole Meunière – Fridays This Season",
          startDate: "2026-01-01T17:00",
          endDate: "2026-04-15T22:00",
          image: "https://www.bleuprovencenaples.com/images/blog/chef_fish_portrait.jpg",
          url: "https://www.bleuprovencenaples.com/blog/dover-sole",
          location: {
            "@type": "Place",
            name: businessSchema.name,
            address: businessSchema.address
          }
        }
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "Event",
          name: "Exclusive Happy Hour: Joie de Vivre at Bleu Provence",
          startDate: "2025-11-01T17:00",
          endDate: "2026-12-31T22:00",
          image: "https://www.bleuprovencenaples.com/images/blog/happy-hour.jpg",
          url: "https://www.bleuprovencenaples.com/blog/happy-hour",
          location: {
            "@type": "Place",
            name: businessSchema.name,
            address: businessSchema.address
          }
        }
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "Event",
          name: "Discover Early Dining at Bleu Provence",
          startDate: "2025-11-01T17:00",
          endDate: "2026-12-31T22:00",
          image: "https://www.bleuprovencenaples.com/images/blog/early-dining.jpg",
          url: "https://www.bleuprovencenaples.com/blog/early-dining",
          location: {
            "@type": "Place",
            name: businessSchema.name,
            address: businessSchema.address
          }
        }
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "BlogPosting",
          headline: "The Three Pillars of Our Cuisine: Our Base Broths",
          author: {
            "@type": "Person",
            name: "Gaspard Toulouppe",
            givenName: "Gaspard",
            familyName: "Toulouppe",
          },
          image: "https://www.bleuprovencenaples.com/images/blog/chef_fish_portrait.jpg",
          datePublished: "2026-03-08T12:00:00-05:00",
          url: "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine"
        }
      },
      {
        "@type": "ListItem",
        position: 5,
        item: {
          "@type": "BlogPosting",
          headline: "Experience the Sensation of Unique Sparkling Wines",
          author: {
            "@type": "Organization",
            name: "Bleu Provence Team"
          },
          image: "https://www.bleuprovencenaples.com/images/blog/champagne.webp",
          datePublished: "2025-12-31T12:00:00-05:00",
          url: "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines"
        }
      },
      {
        "@type": "ListItem",
        position: 6,
        item: {
          "@type": "BlogPosting",
          headline: "Discover the Poetry of the Menu : French Terms at Bleu Provence",
          author: {
            "@type": "Organization",
            name: "Bleu Provence Team"
          },
          image: "https://www.bleuprovencenaples.com/images/blog/french-culinary-terms-bleu-provence.webp",
          datePublished: "2025-11-29T12:00:00-05:00",
          url: "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence"
        }
      },
      {
        "@type": "ListItem",
        position: 7,
        item: {
          "@type": "BlogPosting",
          headline: "The Secrets of the Mediterranean Diet",
          author: {
            "@type": "Organization",
            name: "Bleu Provence Team"
          },
          image: "https://www.bleuprovencenaples.com/images/blog/the-secrets-of-the-mediterranean-diet.webp",
          datePublished: "2025-11-28T12:00:00-05:00",
          url: "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet"
        }
      },
      {
        "@type": "ListItem",
        position: 8,
        item: {
          "@type": "BlogPosting",
          headline: "Food & Wine Pairing: The Art of Perfect Harmony at Bleu Provence",
          author: {
            "@type": "Person",
            name: "Clément Cariot",
            givenName: "Clément",
            familyName: "Cariot",
          },
          image: "https://www.bleuprovencenaples.com/images/blog/food-wine-pairing.webp",
          datePublished: "2025-11-27T12:00:00-05:00",
          url: "https://www.bleuprovencenaples.com/blog/food-wine-pairing"
        }
      }
    ]
  }
};