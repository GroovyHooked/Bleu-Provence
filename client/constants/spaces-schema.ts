import { businessSchema } from "./business-schema";

export const spacesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EventVenue",
      "@id": "https://www.bleuprovencenaples.com/spaces/#venue",
      name: "Bleu Provence Private Event Spaces",
      url: "https://www.bleuprovencenaples.com/spaces",
      description:
        "Elegant private event spaces at Bleu Provence featuring three distinct venues for weddings, corporate events, receptions, and private celebrations.",

      maximumAttendeeCapacity: 200,
      image: {
        "@type": "ImageObject",
        url: "https://www.bleuprovencenaples.com/images/schema/spaces.jpg",
        width: 1200,
        height: 675
      },
      containedInPlace: {
        "@type": "Restaurant",
        "@id": businessSchema["@id"],
        name: businessSchema.name,
        url: businessSchema.url,
        telephone: businessSchema.telephone,
        priceRange: businessSchema.priceRange,
        address: businessSchema.address,
        servesCuisine: businessSchema.servesCuisine,
        image: businessSchema.image
      },

      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "Complimentary Valet Parking"
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Private Event Service Staff"
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Round Tables for 6 to 10 Guests"
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "White Tablecloths"
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Professional Tableware and Glassware"
        }
      ],

      containsPlace: [
        {
          "@type": "Room",
          "@id": "https://www.bleuprovencenaples.com/spaces/#main-dining-room",
          name: "Main Dining Room",
          description:
            "Elegant dining room overlooking the outdoor garden and the restaurant kitchen. Ideal for private luncheons, receptions, and celebrations.",
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/schema/main-dining-room.webp",
            width: 1024,
            height: 626
          }
        },
        {
          "@type": "Room",
          "@id": "https://www.bleuprovencenaples.com/spaces/#crayton-room",
          name: "Crayton Room",
          description:
            "Open-air event space with views of Crayton Cove, perfect for private dinners, receptions, and special gatherings.",
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/schema/Crayton-Room.webp",
            width: 640,
            height: 480
          }
        },
        {
          "@type": "Room",
          "@id": "https://www.bleuprovencenaples.com/spaces/#wine-cellar",
          name: "Wine Cellar",
          description:
            "Intimate wine cellar surrounded by an award-winning collection of more than 3,000 bottles, ideal for wine tastings and private dinners.",
          image: {
            "@type": "ImageObject",
            url: "https://www.bleuprovencenaples.com/images/schema/wine-room.webp",
            width: 1024,
            height: 499
          }
        }
      ]
    },

    {
      "@type": "Service",
      "@id": "https://www.bleuprovencenaples.com/spaces/#events",
      name: "Private Events Booking Service at Bleu Provence",
      provider: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      areaServed: {
        "@id": "https://www.bleuprovencenaples.com/spaces/#venue"
      },
      description:
        "Host weddings, corporate events, private dinners, galas, and celebrations in the elegant event spaces of Bleu Provence."
    },

    {
      "@type": "Offer",
      "@id": "https://www.bleuprovencenaples.com/spaces/#offer",
      name: "Private Event Booking",
      description:
        "Full buyout, partial buyout, or private room reservation for events at Bleu Provence.",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD"
    },

    {
      "@type": "ContactPoint",
      "@id": "https://www.bleuprovencenaples.com/spaces/#contact",
      contactType: "Event Booking",
      url: "https://www.bleuprovencenaples.com/spaces",
      telephone: businessSchema.telephone,
      email: "bleuprovencenaples@hotmail.com",
      availableLanguage: ["English", "French"]
    }
  ]
};
