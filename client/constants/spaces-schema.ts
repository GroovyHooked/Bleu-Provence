export const spacesSchema = {
  "@context": "https://schema.org",
  "@graph": [

    {
      "@type": "EventVenue",
      "@id": "https://www.bleuprovencenaples.com/spaces/#venue",
      name: "Bleu Provence Private Event Spaces",
      url: "https://www.bleuprovencenaples.com/spaces",
      description: "Elegant private event spaces at Bleu Provence featuring three distinct venues for weddings, corporate events, receptions, and private celebrations.",

      maximumAttendeeCapacity: 200,

      containedInPlace: {
        "@type": "Restaurant",
        "@id": "https://www.bleuprovencenaples.com/#restaurant",
        name: "Bleu Provence",
        url: "https://www.bleuprovencenaples.com"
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

      hasPart: [
        {
          "@type": "Room",
          "@id": "https://www.bleuprovencenaples.com/spaces/#main-dining-room",
          name: "Main Dining Room",
          description: "Elegant dining room overlooking the outdoor garden and the restaurant kitchen. Ideal for private luncheons, receptions, and celebrations.",
          amenityFeature: [
            { "@type": "LocationFeatureSpecification", name: "Garden View" },
            { "@type": "LocationFeatureSpecification", name: "Kitchen View" },
            { "@type": "LocationFeatureSpecification", name: "Elegant Dining Atmosphere" }
          ]
        },

        {
          "@type": "Room",
          "@id": "https://www.bleuprovencenaples.com/spaces/#crayton-room",
          name: "Crayton Room",
          description: "Open-air event space with views of Crayton Cove, ideal for private dinners, receptions, and gatherings.",
          amenityFeature: [
            { "@type": "LocationFeatureSpecification", name: "Open-Air Venue" },
            { "@type": "LocationFeatureSpecification", name: "Crayton Cove Views" }
          ]
        },

        {
          "@type": "Room",
          "@id": "https://www.bleuprovencenaples.com/spaces/#wine-cellar",
          name: "Wine Cellar",
          description: "Intimate wine cellar surrounded by a Wine Spectator Grand Award-winning collection of more than 3,000 bottles.",
          amenityFeature: [
            { "@type": "LocationFeatureSpecification", name: "Wine Cellar" },
            { "@type": "LocationFeatureSpecification", name: "Wine Tasting Events" },
            { "@type": "LocationFeatureSpecification", name: "Private Dining Room" }
          ]
        }
      ]
    },

    {
      "@type": "Event",
      "@id": "https://www.bleuprovencenaples.com/spaces/#events",
      name: "Private Events at Bleu Provence",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: {
        "@id": "https://www.bleuprovencenaples.com/spaces/#venue"
      },
      eventStatus: "https://schema.org/EventScheduled",
      description: "Host weddings, corporate events, private dinners, galas, and celebrations in the elegant event spaces of Bleu Provence.",
      typicalAgeRange: "All Ages"
    },

    {
      "@type": "Offer",
      "@id": "https://www.bleuprovencenaples.com/spaces/#offer",
      name: "Private Event Booking",
      description: "Full buyout, partial buyout, or private room reservation for events at Bleu Provence.",
      availability: "https://schema.org/InStock",
      priceCurrency: "USD"
    },

    {
      "@type": "ContactPoint",
      "@id": "https://www.bleuprovencenaples.com/spaces/#contact",
      contactType: "Event Booking",
      url: "https://www.bleuprovencenaples.com/spaces"
    }

  ]
};