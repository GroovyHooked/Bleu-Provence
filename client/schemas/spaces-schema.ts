export const spacesSchema = {
  "@context": "https://schema.org",
  "@graph": [

    // ───────────────────────────────────────────
    // 1. EventVenue
    // ───────────────────────────────────────────
    {
      "@type": "EventVenue",
      "@id": "https://www.bleuprovencenaples.com/spaces/#venue",
      name: "Bleu Provence Private Event Spaces",
      url: "https://www.bleuprovencenaples.com/spaces",
      mainEntityOfPage: "https://www.bleuprovencenaples.com/spaces",
      description:
        "Three elegant private event spaces at Bleu Provence for weddings, corporate events, receptions, and private celebrations in Naples, FL.",
      maximumAttendeeCapacity: 200,
      image: [
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/spaces#imagePrimary",
          url: "https://www.bleuprovencenaples.com/images/schema/main-dining/main-dining-16x9.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/main-dining/main-dining-16x9.jpg",
          width: 1898,
          height: 1068,
          caption: "Main dining room at Bleu Provence"
        },
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/spaces#image1",
          url: "https://www.bleuprovencenaples.com/images/schema/main-dining/main-dining-4x3.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/main-dining/main-dining-4x3.jpg",
          width: 1900,
          height: 1421,
          caption: "Main dining room at Bleu Provence"
        },
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/spaces#image2",
          url: "https://www.bleuprovencenaples.com/images/schema/main-dining/main-dining-1x1.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/main-dining/main-dining-1x1.jpg",
          width: 1421,
          height: 1421,
          caption: "Main dining room at Bleu Provence"
        }
      ],

      // ── Reference to the restaurant ──
      containedInPlace: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },

      // ── Common equipment ──
      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "Complimentary Valet Parking",
          value: true
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Private Event Service Staff",
          value: true
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Round Tables for 6 to 10 Guests",
          value: true
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "White Tablecloths",
          value: true
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Professional Tableware and Glassware",
          value: true
        }
      ],

      // ── The 3 rooms ──
      containsPlace: [
        {
          "@type": "MeetingRoom",
          "@id": "https://www.bleuprovencenaples.com/spaces/#main-dining-room",
          name: "Main Dining Room",
          description:
            "Elegant dining room overlooking the outdoor garden and the restaurant kitchen. Ideal for private luncheons, receptions, and celebrations.",
          image: [
            { "@id": "https://www.bleuprovencenaples.com/images/schema/spaces#imagePrimary"},
            { "@id": "https://www.bleuprovencenaples.com/images/schema/spaces#image1"},
            { "@id": "https://www.bleuprovencenaples.com/images/schema/spaces#image2"}
          ],
          containedInPlace: {
            "@id": "https://www.bleuprovencenaples.com/spaces/#venue"
          },
          offers: {
            "@id": "https://www.bleuprovencenaples.com/spaces/#booking-offer"
          }
        },
        {
          "@type": "MeetingRoom",
          "@id": "https://www.bleuprovencenaples.com/spaces/#crayton-room",
          name: "Crayton Room",
          description:
            "Open-air event space with views of Crayton Cove, perfect for private dinners, receptions, and special gatherings.",
          image:[ 
            {
              "@type": "ImageObject",
              "@id": "https://www.bleuprovencenaples.com/images/schema/crayton-room/crayton-room-16x9#crayton-room-16x9",
              url: "https://www.bleuprovencenaples.com/images/schema/crayton-room/crayton-room-16x9.jpg",
              contentUrl: "https://www.bleuprovencenaples.com/images/schema/crayton-room/crayton-room-16x9.jpg",
              width: 1899,
              height: 1068,
              caption: "Crayton Room at Bleu Provence"
            },
            {
              "@type": "ImageObject",
              "@id": "https://www.bleuprovencenaples.com/images/schema/crayton-room/crayton-room-4x3#crayton-room-4x3",
              url: "https://www.bleuprovencenaples.com/images/schema/crayton-room/crayton-room-4x3.jpg",
              contentUrl: "https://www.bleuprovencenaples.com/images/schema/crayton-room/crayton-room-4x3.jpg",
              width: 1900,
              height: 1425,
              caption: "Crayton Room at Bleu Provence"
            },
            {
              "@type": "ImageObject",
              "@id": "https://www.bleuprovencenaples.com/images/schema/crayton-room/crayton-room-1x1#crayton-room-1x1",
              url: "https://www.bleuprovencenaples.com/images/schema/crayton-room/crayton-room-1x1.jpg",
              contentUrl: "https://www.bleuprovencenaples.com/images/schema/crayton-room/crayton-room-1x1.jpg",
              width: 1425,
              height: 1425,
              caption: "Crayton Room at Bleu Provence"
            }
          ],
          containedInPlace: {
            "@id": "https://www.bleuprovencenaples.com/spaces/#venue"
          },
          offers: {
            "@id": "https://www.bleuprovencenaples.com/spaces/#booking-offer"
          }
        },
        {
          "@type": "MeetingRoom",
          "@id": "https://www.bleuprovencenaples.com/spaces/#wine-room",
          name: "Wine Room",
          description:
            "Intimate wine room surrounded by an award-winning collection of more than 3,000 bottles, ideal for wine tastings and private dinners.",
          image: [ 
            {
              "@type": "ImageObject",
              "@id": "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-16x9#wine-room-16x9",
              url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-16x9.jpg",
              contentUrl: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-16x9.jpg",
              width: 1600,
              height: 900,
              caption: "Wine room at Bleu Provence"
            }, 
            {
              "@type": "ImageObject",
              "@id": "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-4x3#wine-room-4x3",
              url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-4x3.jpg",
              contentUrl: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-4x3.jpg",
              width: 1600,
              height: 1200,
              caption: "Wine room at Bleu Provence"
            }, 
            {
              "@type": "ImageObject",
              "@id": "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-1x1#wine-room-1x1",
              url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-1x1.jpg",
              contentUrl: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-1x1.jpg",
              width: 1200,
              height: 1200,
              caption: "Wine room at Bleu Provence"
            }
          ],
          containedInPlace: {
            "@id": "https://www.bleuprovencenaples.com/spaces/#venue"
          },
          offers: {
            "@id": "https://www.bleuprovencenaples.com/spaces/#booking-offer"
          }
        }
      ]
    },

    // ───────────────────────────────────────────
    // 2. Booking service
    // ───────────────────────────────────────────
    {
      "@type": "Service",
      "@id": "https://www.bleuprovencenaples.com/spaces/#event-service",
      name: "Private Event Booking at Bleu Provence",
      description:
        "Host weddings, corporate events, private dinners, galas, and celebrations in the elegant event spaces of Bleu Provence.",
      provider: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      serviceType: "Private Event Hosting",
      areaServed: {
        "@type": "City",
        name: "Naples",
        "@id": "https://en.wikipedia.org/wiki/Naples,_Florida"
      },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: "https://www.bleuprovencenaples.com/spaces",
        servicePhone: {
          "@type": "ContactPoint",
          telephone: "+12392618239",
          email: "bleuprovencenaples@hotmail.com",
          contactType: "Event Booking",
          availableLanguage: ["English", "French"]
        }
      },
      offers: {
        "@id": "https://www.bleuprovencenaples.com/spaces/#booking-offer"
      }
    },

    // ───────────────────────────────────────────
    // 3. Offer
    // ───────────────────────────────────────────
    {
      "@type": "Offer",
      "@id": "https://www.bleuprovencenaples.com/spaces/#booking-offer",
      name: "Private Event Space Reservation",
      description:
        "Full buyout, partial buyout, or private room reservation for events at Bleu Provence.",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD",
      itemOffered: {
        "@id": "https://www.bleuprovencenaples.com/spaces/#event-service"
      },
      offeredBy: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      }
    },

    // ───────────────────────────────────────────
    // 4. Restaurant
    // ───────────────────────────────────────────
    {
      "@type": "Restaurant",
      "@id": "https://www.bleuprovencenaples.com/#restaurant",
      name: "Bleu Provence",
      url: "https://www.bleuprovencenaples.com",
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
      telephone: "+12392618239",
      hasMenu: { "@id": "https://www.bleuprovencenaples.com/menu#menu" },
      image: [
        { 
          "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9#hero-image-16x9",
          url: "https://www.bleuprovencenaples.com"
        },
        { 
          "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3#hero-image-4x3",
          url: "https://www.bleuprovencenaples.com"
        },
        { 
          "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1#hero-image-1x1",
          url: "https://www.bleuprovencenaples.com"
        }
      ]
    },

    // ───────────────────────────────────────────
    // 5. BreadcrumbList
    // ───────────────────────────────────────────
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.bleuprovencenaples.com/spaces#breadcrumb",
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
          name: "Private Event Spaces",
          item: "https://www.bleuprovencenaples.com/spaces"
        }
      ]
    },

    // ───────────────────────────────────────────
    // 6. Webpage
    // ───────────────────────────────────────────
    {
      "@type": "WebPage",
      "@id": "https://www.bleuprovencenaples.com/spaces#webpage",
      url: "https://www.bleuprovencenaples.com/spaces",
      name: "Private Event Spaces at Bleu Provence | Naples, FL",
      description: "Discover Bleu Provence's elegant private event spaces in Naples, FL — perfect for weddings, corporate events, receptions, and special celebrations.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#website"
      },
      about: {
        "@id": "https://www.bleuprovencenaples.com/spaces#venue"
      },
      mainEntity: {
        "@id": "https://www.bleuprovencenaples.com/spaces#venue"
      },
      breadcrumb: {
        "@id": "https://www.bleuprovencenaples.com/spaces#breadcrumb"
      }
    }
  ]
};
