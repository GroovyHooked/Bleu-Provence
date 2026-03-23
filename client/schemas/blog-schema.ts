export const blogSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ── BreadcrumbList ──────────────────────────────────────
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.bleuprovencenaples.com/blog#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.bleuprovencenaples.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog & Events",
          item: "https://www.bleuprovencenaples.com/blog"
        }
      ]
    },

    // ── CollectionPage ──────────────────────────────────────
    {
      "@type": "CollectionPage",
      "@id": "https://www.bleuprovencenaples.com/blog#webpage",
      url: "https://www.bleuprovencenaples.com/blog",
      name: "Blog & Events – Bleu Provence Naples",
      description:
        "Discover the latest news, exclusive events, and expert wine tips from Bleu Provence in Naples, FL.",
      inLanguage: "en-US",
      isPartOf: {
        "@type": "WebSite",
        "@id": "https://www.bleuprovencenaples.com/#website"
      },
      breadcrumb: {
        "@id": "https://www.bleuprovencenaples.com/blog#breadcrumb"
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },

      // ── ItemList (les vignettes) ──────────────────────────
      mainEntity: {
        "@type": "ItemList",
        "@id": "https://www.bleuprovencenaples.com/blog#item-list",
        name: "News, Events & Articles from Bleu Provence",
        numberOfItems: 8,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: [
          // ─── 1 · Dover Sole (Event) ───────────────────────
          {
            "@type": "ListItem",
            position: 1,
            url: "https://www.bleuprovencenaples.com/blog/dover-sole",
            item: {
              "@type": "FoodEvent",
              "@id":
                "https://www.bleuprovencenaples.com/blog/dover-sole#event",
              name: "Chef Gaspard's Signature Dover Sole Meunière – Fridays This Season",
              description:
                "Every Friday night during the winter season, enjoy Chef Gaspard's signature Sole Meunière at Bleu Provence — a whole Dover sole fillet, pan-seared in clarified butter, finished with lemon, fresh parsley, and a lemon-caper sauce. Served with velvety mashed potatoes and seasonal vegetables. Perfect wine pairing with Chablis, Sancerre, or Meursault from our cellar of over 3,000 selections (Wine Spectator Grand Award). Limited availability — reservations recommended.",
              url: "https://www.bleuprovencenaples.com/blog/dover-sole",
              image: {
                "@type": "ImageObject",
                url: "https://www.bleuprovencenaples.com/images/blog/chef_fish_portrait.jpg",
                width: 640,
                height: 441
              },
              startDate: "2026-01-01T17:00:00-05:00",
              endDate: "2026-04-15T22:00:00-05:00",
              eventSchedule: {
                "@type": "Schedule",
                byDay: "https://schema.org/Friday",
                startTime: "17:00",
                endTime: "22:00",
                startDate: "2026-01-01",
                endDate: "2026-04-15",
                scheduleTimezone: "America/New_York"
              },
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode:
                "https://schema.org/OfflineEventAttendanceMode",
              organizer: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant",
                name: "Bleu Provence",
                url: "https://www.bleuprovencenaples.com"
              },
              performer: {
                "@type": "Person",
                name: "Chef Gaspard"
              },
              location: {
                "@type": "Place",
                name: "Bleu Provence",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "1234 8th Street South",
                  addressLocality: "Naples",
                  addressRegion: "FL",
                  postalCode: "34102",
                  addressCountry: "US"
                }
              },
              offers: {
                "@type": "Offer",
                url: "https://www.bleuprovencenaples.com/blog/dover-sole",
                priceCurrency: "USD",
                availability: "https://schema.org/LimitedAvailability",
                validFrom: "2026-01-01"
              }
            }
          },

          // ─── 2 · Happy Hour (Event) ───────────────────────
          {
            "@type": "ListItem",
            position: 2,
            url: "https://www.bleuprovencenaples.com/blog/happy-hour",
            item: {
              "@type": "FoodEvent",
              "@id":
                "https://www.bleuprovencenaples.com/blog/happy-hour#event",
              name: "Exclusive Happy Hour: Joie de Vivre at Bleu Provence",
              description:
                "Experience French elegance at Bleu Provence with an exclusive daily Happy Hour from 5 PM to 6 PM. Enjoy a curated selection of wines by the glass, signature handcrafted cocktails, and gourmet bar bites inspired by French cuisine — including escargots, quiche Lorraine, mussels, and truffle fries. No reservation required.",
              url: "https://www.bleuprovencenaples.com/blog/happy-hour",
              image: {
                "@type": "ImageObject",
                url: "https://www.bleuprovencenaples.com/images/blog/happy-hour.jpg",
                width: 800,
                height: 533
              },
              startDate: "2025-11-01T17:00:00-04:00",
              endDate: "2026-12-31T18:00:00-05:00",
              eventSchedule: {
                "@type": "Schedule",
                byDay: [
                  "https://schema.org/Monday",
                  "https://schema.org/Tuesday",
                  "https://schema.org/Wednesday",
                  "https://schema.org/Thursday",
                  "https://schema.org/Friday",
                  "https://schema.org/Saturday",
                  "https://schema.org/Sunday"
                ],
                startTime: "17:00",
                endTime: "18:00",
                startDate: "2025-11-01",
                endDate: "2026-12-31",
                scheduleTimezone: "America/New_York"
              },
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode:
                "https://schema.org/OfflineEventAttendanceMode",
              organizer: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant",
                name: "Bleu Provence",
                url: "https://www.bleuprovencenaples.com"
              },
              location: {
                "@type": "Place",
                name: "Bleu Provence",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "1234 8th Street South",
                  addressLocality: "Naples",
                  addressRegion: "FL",
                  postalCode: "34102",
                  addressCountry: "US"
                }
              },
              offers: [
                {
                  "@type": "Offer",
                  name: "Glass of Wine",
                  url: "https://www.bleuprovencenaples.com/blog/happy-hour",
                  validFrom: "2025-11-01T17:00:00-04:00",
                  validThrough: "2026-12-31T18:00:00-05:00",
                  price: "10.00",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  name: "Signature Cocktails",
                  url: "https://www.bleuprovencenaples.com/blog/happy-hour",
                  validFrom: "2025-11-01T17:00:00-04:00",
                  validThrough: "2026-12-31T18:00:00-05:00",
                  price: "12.00",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  name: "Parmesan Pomme Frites",
                  url: "https://www.bleuprovencenaples.com/blog/happy-hour",
                  validFrom: "2025-11-01T17:00:00-04:00",
                  validThrough: "2026-12-31T18:00:00-05:00",
                  price: "8.00",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  name: "Escargots",
                  url: "https://www.bleuprovencenaples.com/blog/happy-hour",
                  validFrom: "2025-11-01T17:00:00-04:00",
                  validThrough: "2026-12-31T18:00:00-05:00",
                  price: "13.00",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock"
                }
              ]
            }
          },

          // ─── 3 · Early Dining (Event) ─────────────────────
          {
            "@type": "ListItem",
            position: 3,
            url: "https://www.bleuprovencenaples.com/blog/early-dining",
            item: {
              "@type": "FoodEvent",
              "@id":
                "https://www.bleuprovencenaples.com/blog/early-dining#event",
              name: "Discover Early Dining at Bleu Provence – 20 % Off",
              description:
                "Save 20 % off the entire menu every day when your dinner starts between 5:00 PM and 5:30 PM. Savor signature Provençal dishes like Pan-Seared Grouper, Duck Leg Confit, and Wagyu Beef Sirloin. Reservation recommended. Dine-in only; order placed by 5:15 PM. Excludes holidays and special events.",
              url: "https://www.bleuprovencenaples.com/blog/early-dining",
              image: {
                "@type": "ImageObject",
                url: "https://www.bleuprovencenaples.com/images/blog/early-dining.jpg",
                width: 648,
                height: 356
              },
              startDate: "2025-11-01T17:00:00-04:00",
              endDate: "2026-12-31T17:30:00-05:00",
              eventSchedule: {
                "@type": "Schedule",
                byDay: [
                  "https://schema.org/Monday",
                  "https://schema.org/Tuesday",
                  "https://schema.org/Wednesday",
                  "https://schema.org/Thursday",
                  "https://schema.org/Friday",
                  "https://schema.org/Saturday",
                  "https://schema.org/Sunday"
                ],
                startTime: "17:00",
                endTime: "17:30",
                startDate: "2025-11-01",
                endDate: "2026-12-31",
                scheduleTimezone: "America/New_York"
              },
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode:
                "https://schema.org/OfflineEventAttendanceMode",
              organizer: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant",
                name: "Bleu Provence",
                url: "https://www.bleuprovencenaples.com"
              },
              location: {
                "@type": "Place",
                name: "Bleu Provence",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "1234 8th Street South",
                  addressLocality: "Naples",
                  addressRegion: "FL",
                  postalCode: "34102",
                  addressCountry: "US"
                }
              },
              offers: {
                "@type": "Offer",
                name: "Early Dining – 20 % Off Entire Menu",
                url: "https://www.bleuprovencenaples.com/blog/early-dining",
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                validFrom: "2025-11-01",
                validThrough: "2026-12-31",
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  priceCurrency: "USD",
                  referenceQuantity: {
                    "@type": "QuantitativeValue",
                    value: "20",
                    unitCode: "P1"
                  }
                }
              }
            }
          },

          // ─── 4 · Beef Wellington (Event) ───────────────────────
          {
            "@type": "ListItem",
            position: 4,
            url: "https://www.bleuprovencenaples.com/blog/beef-wellington",
            item: {
              "@type": "FoodEvent",
              "@id":
                "https://www.bleuprovencenaples.com/blog/beef-wellington#event",
              name: "Chef Gaspard's Wagyu Beef Wellington Returns",
              description:
                "Experience the culinary artistry of Beef Wellington, a timeless French classic, prepared with the finest ingredients and served with seasonal accompaniments. A special event at Bleu Provence.",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              eventStatus: "https://schema.org/EventScheduled",
              url: "https://www.bleuprovencenaples.com/blog/beef-wellington",
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-1x1.jpg",
                  contentUrl: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-1x1.jpg",
                  width: 1200,
                  height: 1200,
                  caption: "Beef Wellington at Bleu Provence"
                },
                // ── ImageObject 2 ─────────────────────────────────────────
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-4x3.jpg",
                  contentUrl: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-4x3.jpg",
                  width: 1599,
                  height: 1199,
                  caption: "Beef Wellington at Bleu Provence"
                },
                // ── ImageObject 3 ─────────────────────────────────────────
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image3",
                  url: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-16x9.jpg",
                  contentUrl: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-16x9.jpg",
                  width: 1599,
                  height: 899,
                  caption: "Beef Wellington at Bleu Provence"
                },
              ],
              startDate: "2026-03-29T17:00:00-05:00",
              endDate: "2026-03-29T22:00:00-05:00",
              organizer: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant",
                name: "Bleu Provence",
                url: "https://www.bleuprovencenaples.com"
              },
              location: {
                "@type": "Place",
                name: "Bleu Provence",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "1234 8th Street South",
                  addressLocality: "Naples",
                  addressRegion: "FL",
                  postalCode: "34102",
                  addressCountry: "US"
                }
              },
              offers: {
                "@type": "Offer",
                availability: "https://schema.org/InStock",
                validFrom: "2026-03-22",
                validThrough: "2026-03-29",
                url: "https://www.resy.com/cities/naples-fl/venues/bleu-provence",
                price: 71.99,
                priceCurrency: "USD",
              }
            }
          },

          // ─── 5 · Blog — Base Broths ───────────────────────
          {
            "@type": "ListItem",
            position: 5,
            url: "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine",
            item: {
              "@type": "BlogPosting",
              "@id":
                "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#article",
              headline:
                "The Three Pillars of Our Cuisine: Our Base Broths",
              url: "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine",
              datePublished: "2026-03-08T12:00:00-05:00",
              author: {
                "@type": "Person",
                name: "Chef Gaspard"
              },
              publisher: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant"
              },
              image: {
                "@type": "ImageObject",
                url: "https://www.bleuprovencenaples.com/images/blog/chef_fish_portrait.jpg",
                width: 640,
                height: 441
              }
            }
          },

          // ─── 6 · Blog — Sparkling Wines ───────────────────
          {
            "@type": "ListItem",
            position: 6,
            url: "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines",
            item: {
              "@type": "BlogPosting",
              "@id":
                "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines#article",
              headline:
                "Experience the Sensation of Unique Sparkling Wines",
              url: "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines",
              datePublished: "2025-12-31T12:00:00-05:00",
              author: {
                "@type": "Organization",
                name: "Bleu Provence",
                url: "https://www.bleuprovencenaples.com"
              },
              publisher: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant"
              },
              image: {
                "@type": "ImageObject",
                url: "https://www.bleuprovencenaples.com/images/blog/champagne.webp",
                width: 640,
                height: 431
              }
            }
          },

          // ─── 7 · Blog — French Culinary Terms ─────────────
          {
            "@type": "ListItem",
            position: 7,
            url: "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence",
            item: {
              "@type": "BlogPosting",
              "@id":
                "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence#article",
              headline:
                "Discover the Poetry of the Menu: French Terms at Bleu Provence",
              url: "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence",
              datePublished: "2025-11-29T12:00:00-05:00",
              author: {
                "@type": "Organization",
                name: "Bleu Provence",
                url: "https://www.bleuprovencenaples.com"
              },
              publisher: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant"
              },
              image: {
                "@type": "ImageObject",
                url: "https://www.bleuprovencenaples.com/images/blog/french-culinary-terms-bleu-provence.webp",
                width: 1200,
                height: 806
              }
            }
          },

          // ─── 8 · Blog — Mediterranean Diet ────────────────
          {
            "@type": "ListItem",
            position: 8,
            url: "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet",
            item: {
              "@type": "BlogPosting",
              "@id":
                "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#article",
              headline: "The Secrets of the Mediterranean Diet",
              url: "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet",
              datePublished: "2025-11-28T12:00:00-05:00",
              author: {
                "@type": "Organization",
                name: "Bleu Provence",
                url: "https://www.bleuprovencenaples.com"
              },
              publisher: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant"
              },
              image: {
                "@type": "ImageObject",
                url: "https://www.bleuprovencenaples.com/images/blog/the-secrets-of-the-mediterranean-diet.webp",
                width: 640,
                height: 416
              }
            }
          },

          // ─── 9 · Blog — Food & Wine Pairing ──────────────
          {
            "@type": "ListItem",
            position: 9,
            url: "https://www.bleuprovencenaples.com/blog/food-wine-pairing",
            item: {
              "@type": "BlogPosting",
              "@id":
                "https://www.bleuprovencenaples.com/blog/food-wine-pairing#article",
              headline:
                "Food & Wine Pairing: The Art of Perfect Harmony at Bleu Provence",
              url: "https://www.bleuprovencenaples.com/blog/food-wine-pairing",
              datePublished: "2025-11-27T12:00:00-05:00",
              author: {
                "@type": "Person",
                name: "Clément Cariot"
              },
              publisher: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant"
              },
              image: {
                "@type": "ImageObject",
                url: "https://www.bleuprovencenaples.com/images/blog/food-wine-pairing.webp",
                width: 799,
                height: 476
              }
            }
          }
        ]
      }
    }
  ]
};
