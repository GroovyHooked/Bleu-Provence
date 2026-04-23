import { restaurantRef } from "./schema-constants";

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
          name: "News & Events",
          item: "https://www.bleuprovencenaples.com/blog"
        }
      ]
    },

    // ── Restaurant ──────────────────────────────────────
    restaurantRef,

    // ── CollectionPage ──────────────────────────────────────
    {
      "@type": "CollectionPage",
      "@id": "https://www.bleuprovencenaples.com/blog#webpage",
      url: "https://www.bleuprovencenaples.com/blog",
      name: "News & Events | Bleu Provence Naples",
      description:
        "Stay updated with the latest news, upcoming events, and culinary articles from Bleu Provence.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#website"
      },
      breadcrumb: {
        "@id": "https://www.bleuprovencenaples.com/blog#breadcrumb"
      },

      // ── ItemList (les vignettes) ──────────────────────────
      mainEntity: {
        "@type": "ItemList",
        "@id": "https://www.bleuprovencenaples.com/blog#item-list",
        name: "News, Events & Articles from Bleu Provence",
        numberOfItems: 11,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: [
          // ─── 1 · Dover Sole (Event) ───────────────────────
          {
            "@type": "ListItem",
            position: 1,
            url: "https://www.bleuprovencenaples.com/blog/dover-sole",
            item: {
              "@type": "FoodEvent",
              "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#event",
              name: "Chef Gaspard's Signature Dover Sole Meunière – Fridays This Season",
              description: "Every Friday night during the winter season, enjoy Chef Gaspard's signature Sole Meunière at Bleu Provence — a whole Dover sole fillet, pan-seared in clarified butter, finished with lemon, fresh parsley, and a lemon-caper sauce. Served with velvety mashed potatoes and seasonal vegetables. Perfect wine pairing with Chablis, Sancerre, or Meursault from our cellar of over 3,000 selections (Wine Spectator Grand Award). Limited availability — reservations recommended.",
              url: "https://www.bleuprovencenaples.com/blog/dover-sole",
              image:[
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/dover-sole/dover-sole-16x9.jpg",
                  width: 1896,
                  height: 1066,
                  caption: "Chef Gaspard’s Signature Dover Sole Meunière"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#image1",
                  url: "https://www.bleuprovencenaples.com/images/schema/dover-sole/dover-sole-4x3.jpg",
                  width: 1686,
                  height: 1264,
                  caption: "Chef Gaspard’s Signature Dover Sole Meunière"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/dover-sole/dover-sole-1x1.jpg",
                  width: 1264,
                  height: 1264,
                  caption: "Chef Gaspard’s Signature Dover Sole Meunière"
                }
              ],
              startDate: "2026-01-01T17:00:00-05:00",
              endDate: "2026-04-15T22:00:00-04:00",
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
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              organizer: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant",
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
                price: 85.99,
                priceCurrency: "USD",
                priceSpecification: {
                  "@type": "PriceSpecification",
                  minPrice: 85.99,
                  maxPrice: 87.99,
                  priceCurrency: "USD"
                },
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
              "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#event",
              name: "Exclusive Happy Hour: Joie de Vivre at Bleu Provence",
              description: "Experience French elegance at Bleu Provence with an exclusive daily Happy Hour from 5 PM to 6 PM. Enjoy a curated selection of wines by the glass, signature handcrafted cocktails, and gourmet bar bites inspired by French cuisine — including escargots, quiche Lorraine, mussels, and truffle fries. No reservation required.",
              url: "https://www.bleuprovencenaples.com/blog/happy-hour",
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/happy-hour/cocktails-16x9.jpg",
                  width: 1898,
                  height: 1067,
                  caption: "Cocktails at Bleu Provence"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#image1",
                  url: "https://www.bleuprovencenaples.com/images/schema/happy-hour/cocktails-4x3.jpg",
                  width: 1686,
                  height: 1264,
                  caption: "Cocktails at Bleu Provence"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/happy-hour/cocktails-1x1.jpg",
                  width: 1200,
                  height: 1200,
                  caption: "Cocktails at Bleu Provence"
                }
              ],
              startDate: "2025-11-01T17:00:00-05:00",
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
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              organizer: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant",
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
                  validFrom: "2025-11-01",
                  validThrough: "2026-12-31",
                  price: 10.00,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  name: "Signature Cocktails",
                  url: "https://www.bleuprovencenaples.com/blog/happy-hour",
                  validFrom: "2025-11-01",
                  validThrough: "2026-12-31",
                  price: 12.00,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  name: "Parmesan Pomme Frites",
                  url: "https://www.bleuprovencenaples.com/blog/happy-hour",
                  validFrom: "2025-11-01",
                  validThrough: "2026-12-31",
                  price: 8.00,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock"
                },
                {
                  "@type": "Offer",
                  name: "Escargots",
                  url: "https://www.bleuprovencenaples.com/blog/happy-hour",
                  validFrom: "2025-11-01",
                  validThrough: "2026-12-31",
                  price: 13.00,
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
              "@id": "https://www.bleuprovencenaples.com/blog/early-dining#event",
              name: "Discover Early Dining at Bleu Provence – 20 % Off",
              description: "Save 20 % off the entire menu every day when your dinner starts between 5:00 PM and 5:30 PM. Savor signature Provençal dishes like Pan-Seared Grouper, Duck Leg Confit, and Wagyu Beef Sirloin. Reservation recommended. Dine-in only; order placed by 5:15 PM. Excludes holidays and special events.",
              url: "https://www.bleuprovencenaples.com/blog/early-dining",
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/early-dining#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/early-dining/early-dining-16x9.jpg",
                  width: 1870,
                  height: 1052,
                  caption: "Dishes on a table"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/early-dining#image1",
                  url: "https://www.bleuprovencenaples.com/images/schema/early-dining/early-dining-4x3.jpg",
                  width: 1402,
                  height: 1052,
                  caption: "Dishes on a table"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/early-dining#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/early-dining/early-dining-1x1.jpg",
                  width: 1052,
                  height: 1052,
                  caption: "Dishes on a table"
                }
              ],
              startDate: "2025-11-01T17:00:00-05:00",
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
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              organizer: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant",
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
                price: 0,
                priceCurrency: "USD",
                availability: "https://schema.org/InStock",
                validFrom: "2025-11-01",
                validThrough: "2026-12-31",
                description: "20% off the entire menu for dinner started between 5:00 PM and 5:30 PM",
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  priceCurrency: "USD",
                  referenceQuantity: {
                    "@type": "QuantitativeValue",
                    value: 20,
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
              "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#event",
              name: "Chef Gaspard's Wagyu Beef Wellington Returns",
              description: "Experience the culinary artistry of Beef Wellington, a timeless French classic, prepared with the finest ingredients and served with seasonal accompaniments. A special event at Bleu Provence.",
              url: "https://www.bleuprovencenaples.com/blog/beef-wellington",
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-16x9.jpg",
                  width: 1599,
                  height: 899,
                  caption: "Beef Wellington at Bleu Provence"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image1",
                  url: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-4x3.jpg",
                  width: 1599,
                  height: 1199,
                  caption: "Beef Wellington at Bleu Provence"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-1x1.jpg",
                  width: 1200,
                  height: 1200,
                  caption: "Beef Wellington at Bleu Provence"
                }
              ],
              startDate: "2026-03-29T17:00:00-05:00",
              endDate: "2026-03-29T22:00:00-05:00",
              eventSchedule: {
                "@type": "Schedule",
                byDay: "https://schema.org/Sunday",
                startTime: "17:00",
                endTime: "22:00",
                startDate: "2026-03-29",
                endDate: "2026-03-29",
                scheduleTimezone: "America/New_York"
              },
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              organizer: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant",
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

          // ─── 5 · Easter Menu (Event) ───────────────────────
          {
            "@type": "ListItem",
            position: 5,
            url: "https://www.bleuprovencenaples.com/blog/easter-menu",
            item: {
              "@type": "FoodEvent",
              "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#event",
              name: "Chef Gaspard's Easter Menu | April 5, 2026",
              description: "Experience the culinary artistry of Easter menu, prepared with the finest ingredients and served with seasonal accompaniments. A special event at Bleu Provence.",
              url: "https://www.bleuprovencenaples.com/blog/easter-menu",
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/images/schema/easter-menu#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/easter-menu/easter-menu-16x9.jpg",
                  width: 1918,
                  height: 1079,
                  caption: "Easter eggs"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/images/schema/easter-menu#image1",
                  url: "https://www.bleuprovencenaples.com/images/schema/easter-menu/easter-menu-4x3.jpg",
                  width: 1560,
                  height: 1170,
                  caption: "Easter eggs"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/images/schema/easter-menu#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/easter-menu/easter-menu-1x1.jpg",
                  width: 1170,
                  height: 1170,
                  caption: "Easter eggs"
                }
              ],
              startDate: "2026-04-05T14:00:00-04:00",
              endDate: "2026-04-05T21:00:00-04:00",
              eventSchedule: {
                "@type": "Schedule",
                byDay: "https://schema.org/Sunday",
                startTime: "14:00",
                endTime: "21:00",
                startDate: "2026-04-05",
                endDate: "2026-04-05",
                scheduleTimezone: "America/New_York"
              },
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              organizer: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant",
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
                validFrom: "2026-03-26",
                validThrough: "2026-04-05",
                url: "https://www.resy.com/cities/naples-fl/venues/bleu-provence",
                price: 90,
                priceCurrency: "USD",
              }
            }
          },

          // ─── 6 · Mother's Day (Event) ───────────────────────
          {
            "@type": "ListItem",
            position: 6,
            url: "https://www.bleuprovencenaples.com/blog/mothers-day",
            item: {
              "@type": "FoodEvent",
              "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#event",
              name: "Mother's Day at Bleu Provence",
              description: "Celebrate Mother's Day at Bleu Provence with a special three-course prix fixe menu. Enjoy classic French dishes prepared with fresh, seasonal ingredients, including our signature Lobster Bisque, Beef Bourguignon, and Crème Brûlée. Perfect for a memorable family meal in a charming Provençal setting.",
              url: "https://www.bleuprovencenaples.com/blog/mothers-day",
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#primaryimage",
                  "url": "https://www.bleuprovencenaples.com/images/schema/mothers-day/mothers-day-16x9.jpg",
                  "width": 640,
                  "height": 360,
                  "caption": "Mother's Day at Bleu Provence"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#image1",
                  "url": "https://www.bleuprovencenaples.com/images/schema/mothers-day/mothers-day-4x3.jpg",
                  "width": 569,
                  "height": 427,
                  "caption": "Mother's Day at Bleu Provence"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#image2",
                  "url": "https://www.bleuprovencenaples.com/images/schema/mothers-day/mothers-day-1x1.jpg",
                  "width": 426,
                  "height": 426,
                  "caption": "Mother's Day at Bleu Provence"
                }
              ],
              startDate: "2026-05-10T16:00:00-04:00",
              endDate: "2026-05-10T21:00:00-04:00",
              eventSchedule: {
                "@type": "Schedule",
                "byDay": "https://schema.org/Sunday",
                "startTime": "16:00",
                "endTime": "21:00",
                "startDate": "2026-05-10",
                "endDate": "2026-05-10",
                "scheduleTimezone": "America/New_York"
              },
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              organizer: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant",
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
                url: "https://www.bleuprovencenaples.com/blog/mothers-day",
                price: 80,
                priceCurrency: "USD",
                availability: "https://schema.org/LimitedAvailability",
                validFrom: "2026-04-10",
                validThrough: "2026-05-10",
                bookingTime: "2026-04-10T09:00:00-04:00"
              }
            }
          },

          // ─── 7 · Blog — Base Broths ───────────────────────
          {
            "@type": "ListItem",
            position: 7,
            url: "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine",
            item: {
              "@type": "BlogPosting",
              "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#article",
              headline: "The Three Pillars of Our Cuisine: Our Base Broths",
              url: "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine",
              datePublished: "2026-03-08T12:00:00-05:00",
              dateModified: "2026-03-08T12:00:00-05:00",
              author: {
                "@type": "Person",
                name: "Gaspard Toulouppe",
                sameAs: [
                  "https://www.instagram.com/chef_gaspard_13/",
                  "https://www.facebook.com/gaspard.toulouppe/"
                ]
              },
              publisher: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant"
              },
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/three-pillars/chef_fish_portrait-16x9.jpg",
                  width: 1600,
                  height: 900,
                  caption: "Chef Gaspard Toulouppe holding a fish"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#image1",
                  url: "https://www.bleuprovencenaples.com/images/schema/three-pillars/chef_fish_portrait-4x3.jpg",
                  width: 1600,
                  height: 1200,
                  caption: "Chef Gaspard Toulouppe holding a fish"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/three-pillars/chef_fish_portrait-1x1.jpg",
                  width: 1600,
                  height: 1600,
                  caption: "Chef Gaspard Toulouppe holding a fish"
                }
              ]
            }
          },

          // ─── 8 · Blog — Sparkling Wines ───────────────────
          {
            "@type": "ListItem",
            position: 8,
            url: "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines",
            item: {
              "@type": "BlogPosting",
              "@id": "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines#article",
              headline: "Experience the Sensation of Unique Sparkling Wines",
              url: "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines",
              datePublished: "2025-12-31T12:00:00-05:00",
              dateModified: "2025-12-31T12:00:00-05:00",
              author: {
                "@type": "Person",
                "@id": "https://www.bleuprovencenaples.com/#thomas-cariot",
                name: "Thomas Cariot",
                jobTitle: "Digital Marketing Manager",
                worksFor: {
                  "@id": "https://www.bleuprovencenaples.com/#restaurant"
                },
                sameAs: [
                  "https://www.facebook.com/thomas.cariot.1",
                  "hhttps://www.instagram.com/groovyhooked/",
                  "https://www.linkedin.com/in/thomascariot/"
                ]
              },
              publisher: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant"
              },
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines/champagne-16x9.jpg",
                  width: 1900,
                  height: 1068,
                  caption: "Champagne glass tray"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines#image1",
                  url: "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines/champagne-1x1.jpg",
                  width: 1280,
                  height: 1280,
                  caption: "Champagne glass tray"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines/champagne-4x3.jpg",
                  width: 1706,
                  height: 1280,
                  caption: "Champagne glass tray"
                }
              ]
            }
          },

          // ─── 9 · Blog — French Culinary Terms ─────────────
          {
            "@type": "ListItem",
            position: 9,
            url: "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence",
            item: {
              "@type": "BlogPosting",
              "@id": "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence#article",
              headline: "Discover the Poetry of the Menu: French Terms at Bleu Provence",
              url: "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence",
              datePublished: "2025-11-29T12:00:00-05:00",
              dateModified: "2025-11-29T12:00:00-05:00",
              author: {
                "@type": "Person",
                "@id": "https://www.bleuprovencenaples.com/#thomas-cariot",
                name: "Thomas Cariot",
                jobTitle: "Digital Marketing Manager",
                worksFor: {
                  "@id": "https://www.bleuprovencenaples.com/#restaurant"
                },
                sameAs: [
                  "https://www.facebook.com/thomas.cariot.1",
                  "hhttps://www.instagram.com/groovyhooked/",
                  "https://www.linkedin.com/in/thomascariot/"
                ]
              },
              publisher: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant"
              },
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/culinary-terms/bernaise-16x9.jpg",
                  width: 1700,
                  height: 953,
                  caption: "Béarnaise sauce in a white bowl"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence#image1",
                  url: "https://www.bleuprovencenaples.com/images/schema/culinary-terms/bernaise-4x3.jpg",
                  width: 1700,
                  height: 1275,
                  caption: "Béarnaise sauce in a white bowl"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/culinary-terms/bernaise-1x1.jpg",
                  width: 1700,
                  height: 1700,
                  caption: "Béarnaise sauce in a white bowl"
                }
              ]
            }
          },

          // ─── 10 · Blog — Mediterranean Diet ────────────────
          {
            "@type": "ListItem",
            position: 10,
            url: "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet",
            item: {
              "@type": "BlogPosting",
              "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#article",
              headline: "The Secrets of the Mediterranean Diet",
              url: "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet",
              datePublished: "2025-11-28T12:00:00-05:00",
              dateModified: "2025-11-28T12:00:00-05:00",
              author: {
                "@type": "Person",
                "@id": "https://www.bleuprovencenaples.com/#thomas-cariot",
                name: "Thomas Cariot",
                jobTitle: "Digital Marketing Manager",
                worksFor: {
                  "@id": "https://www.bleuprovencenaples.com/#restaurant"
                },
                sameAs: [
                  "https://www.facebook.com/thomas.cariot.1",
                  "hhttps://www.instagram.com/groovyhooked/",
                  "https://www.linkedin.com/in/thomas-cariot/"
                ]
              },
              publisher: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant"
              },
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-16x9.jpg",
                  width: 1918,
                  height: 1078,
                  caption: "Mediterranean vegetables on a table"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#image1",
                  url: "https://www.bleuprovencenaples.com/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-4x3.jpg",
                  width: 1659,
                  height: 1244,
                  caption: "Mediterranean vegetables on a table"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-1x1.jpg",
                  width: 1244,
                  height: 1244,
                  caption: "Mediterranean vegetables on a table"
                }
              ]
            }
          },

          // ─── 11 · Blog — Food & Wine Pairing ──────────────
          {
            "@type": "ListItem",
            position: 11,
            url: "https://www.bleuprovencenaples.com/blog/food-wine-pairing",
            item: {
              "@type": "BlogPosting",
              "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing#article",
              headline: "Food & Wine Pairing: The Art of Perfect Harmony at Bleu Provence",
              url: "https://www.bleuprovencenaples.com/blog/food-wine-pairing",
              datePublished: "2025-11-27T12:00:00-05:00",
              dateModified: "2025-11-27T12:00:00-05:00",
              author: {
                "@type": "Person",
                name: "Clément Cariot",
                sameAs: [
                  "https://www.instagram.com/clemcc/",
                  "https://www.linkedin.com/in/clement-cariot-14869a2/",
                  "https://www.facebook.com/clement.cariot"
                ]
              },
              publisher: {
                "@id": "https://www.bleuprovencenaples.com/#restaurant"
              },
              image: [
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing#primaryimage",
                  url: "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing/food-wine-pairing-16x9.jpg",
                  width: 1899,
                  height: 1068,
                  caption: "Food and wine pairing"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing#image1",
                  url: "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing/food-wine-pairing-4x3.jpg",
                  width: 1543,
                  height: 1158,
                  caption: "Food and wine pairing"
                },
                {
                  "@type": "ImageObject",
                  "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing#image2",
                  url: "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing/food-wine-pairing-1x1.jpg",
                  width: 995,
                  height: 995,
                  caption: "Food and wine pairing"
                }
              ]
            }
          }
        ]
      }
    }
  ]
};
