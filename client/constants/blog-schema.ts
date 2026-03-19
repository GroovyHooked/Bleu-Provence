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
    servesCuisine: businessSchema.servesCuisine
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
          organizer: {
            "@type": "Restaurant",
            name: businessSchema.name,
            image: businessSchema.image,
            url: businessSchema.url,
            telephone: businessSchema.telephone,
            address: businessSchema.address,
            priceRange: businessSchema.priceRange,
            servesCuisine: businessSchema.servesCuisine
          },
          performer: businessSchema.employee[2],
          description: "Every Friday night during the winter season, enjoy Chef Gaspard’s signature Sole Meunière at Bleu Provence, an award-winning French restaurant in Naples, Florida. A whole Dover sole fillet, cooked to perfection, floured and pan-seared in clarified butter, finished with lemon, fresh parsley, and a lemon-caper sauce. Served with velvety mashed potatoes and seasonal vegetables. Perfect wine pairing with Chablis, Sancerre, or Meursault from our cellar of over 3,000 selections (Wine Spectator Grand Award). An authentic Provençal dining experience—limited availability. Reservations recommended at (239) 261-8239. Dover Sole Meunière—Price subject to market conditions.",
          eventStatus: "https://schema.org/EventScheduled",
          offers: {
            "@type": "Offer",
            priceCurrency: "USD"
          },
          startDate: "2026-01-01T17:00",
          endDate: "2026-04-15T22:00",
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/blog/chef_fish_portrait.jpg",
            width: 640,
            height: 441
          },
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
           organizer: {
            "@type": "Restaurant",
            name: businessSchema.name,
            image: businessSchema.image,
            url: businessSchema.url,
            telephone: businessSchema.telephone,
            address: businessSchema.address,
            priceRange: businessSchema.priceRange,
            servesCuisine: businessSchema.servesCuisine
          },
           performer: {
            "@type": "Organization",
            name: "Bleu Provence"
          },
          description: "Experience the essence of French elegance at Bleu Provence in Naples, Florida, with an exclusive daily Happy Hour from 5 PM to 6 PM. This refined bar experience invites guests to unwind in an intimate and sophisticated atmosphere, featuring a curated selection of wines by the glass, signature handcrafted cocktails, and gourmet bar bites inspired by French cuisine. Enjoy premium offerings such as rosé champagne, prosecco, Sauvignon Blanc, and Cabernet Sauvignon, alongside cocktails like Aperol Spritz, Lychee Margarita, and Black Cherry Cosmo. Complement your drink with delicacies including escargots, cheese plates, quiche Lorraine, mussels, and truffle fries. Designed for discerning locals and visitors alike, Bleu Provence’s Happy Hour is a calm and elegant alternative to traditional promotions—perfect for relaxing after shopping, meeting friends, or savoring the sunset in Naples. No reservation required.",
          offerCount: 15,
          offers: [
            {
              "@type": "Offer",
              itemOffered: { "@type": "MenuItem", "name": "Glass of Wine" },
              price: "10",
              priceCurrency: "USD"
            },
            {
              "@type": "Offer",
              itemOffered: { "@type": "MenuItem", "name": "Signature cocktails" },
              price: "12",
              priceCurrency: "USD"
            },
            {
              "@type": "Offer",
              itemOffered: { "@type": "MenuItem", "name": "Parmesan Pomme Frites" },
              price: "8",
              priceCurrency: "USD"
            },
            {
              "@type": "Offer",
              itemOffered: { "@type": "MenuItem", "name": "Escargots" },
              price: "13",
              priceCurrency: "USD"
            }
          ],
          eventStatus: "https://schema.org/EventScheduled",
          startDate: "2025-11-01T17:00",
          endDate: "2026-12-31T22:00",
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/blog/happy-hour.jpg",
            width: 800,
            height: 533
          },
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
          organizer: {
            "@type": "Restaurant",
            name: businessSchema.name,
            image: businessSchema.image,
            url: businessSchema.url,
            telephone: businessSchema.telephone,
            address: businessSchema.address,
            priceRange: businessSchema.priceRange,
            servesCuisine: businessSchema.servesCuisine
          },
           performer: {
            "@type": "Organization",
            name: "Bleu Provence"
          },
          description: "Enjoy Early Dining at Bleu Provence, the award-winning family-owned French restaurant in Naples, Florida since 1999. Save 20% off the entire menu every day when your dinner starts between 5:00 PM and 5:30 PM. Savor signature Provençal dishes like Pan-Seared Grouper, Duck Leg Confit, Wagyu Beef Sirloin, plus all starters and desserts at this exclusive discount. Perfect for a tranquil, intimate twilight experience with attentive service in our cozy dining room. Terms: Reservation or arrival 5:00–5:30 PM; order placed by 5:15 PM; dine-in only; not combinable with other offers; excludes holidays and special events. No late constraints—relax and enjoy. Reserve now at (239) 261-8239. Bleu Provence, 1234 8th Street South, Naples, FL 34102.",
          offers: {
            "@type": "Offer",
            name: "Early Dining Offer – 20% Off Menu",
            description: "20% discount on the entire menu daily from 5:00 PM to 5:30 PM at Bleu Provence, Naples FL. Reservation recommended. Dine-in only, order placed by 5:15 PM. Excludes holidays.",
            discount: "20",
            discountCurrency: "USD",
            additionalProperty: [
              {
                "@type": "PropertyValue",
                name: "Discount",
                value: "20%",
                unitText: "percent"
              }
            ],
            availabilityStarts: "T17:00",
            availabilityEnds: "T17:30",
            priceCurrency: "USD"
          },
          startDate: "2025-11-01T17:00",
          endDate: "2026-12-31T22:00",
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/blog/early-dining.jpg",
            width: 648,
            height: 356
          },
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
          author: businessSchema.employee[2],
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/blog/chef_fish_portrait.jpg",
            width: 640,
            height: 441
          },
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
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/blog/champagne.webp",
            width: 640,
            height: 431
          },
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
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/blog/french-culinary-terms-bleu-provence.webp",
            width: 1200,
            height: 806
          },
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
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/blog/the-secrets-of-the-mediterranean-diet.webp",
            width: 640,
            height: 416
          },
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
          author: businessSchema.employee[0],
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/blog/food-wine-pairing.webp",
            width: 799,
            height: 476
          },
          datePublished: "2025-11-27T12:00:00-05:00",
          url: "https://www.bleuprovencenaples.com/blog/food-wine-pairing"
        }
      }
    ]
  }
};