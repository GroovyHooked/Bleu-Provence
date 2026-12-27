import { PAGE_SEO } from "@/constants/seo";
import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  restaurantAddress,
  restaurantGeo,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "./schema-constants";

const SPACES_URL = `${SITE_URL}/spaces`;

export const spacesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,

    // ── Shared Images ────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": `${SPACES_URL}#image-venue-16x9`,
      url: `${SITE_URL}/images/schema/main-dining/main-dining-16x9.jpg`,
      contentUrl: `${SITE_URL}/images/schema/main-dining/main-dining-16x9.jpg`,
      width: 1898,
      height: 1068,
      caption: "Main Dining Room at Bleu Provence",
    },
    {
      "@type": "ImageObject",
      "@id": `${SPACES_URL}#image-venue-4x3`,
      url: `${SITE_URL}/images/schema/main-dining/main-dining-4x3.jpg`,
      contentUrl: `${SITE_URL}/images/schema/main-dining/main-dining-4x3.jpg`,
      width: 1900,
      height: 1421,
      caption: "Main Dining Room at Bleu Provence",
    },
    {
      "@type": "ImageObject",
      "@id": `${SPACES_URL}#image-venue-1x1`,
      url: `${SITE_URL}/images/schema/main-dining/main-dining-1x1.jpg`,
      contentUrl: `${SITE_URL}/images/schema/main-dining/main-dining-1x1.jpg`,
      width: 1421,
      height: 1421,
      caption: "Main Dining Room at Bleu Provence",
    },

    // ── EventVenue ──────────────────────────────────────────
    {
      "@type": "EventVenue",
      "@id": `${SPACES_URL}#venue`,
      name: "Bleu Provence Private Event Spaces",
      url: SPACES_URL,
      telephone: "+1-239-261-8239",
      address: restaurantAddress,
      geo: restaurantGeo,
      mainEntityOfPage: {
        "@id": `${SPACES_URL}#webpage`,
      },
      description:
        "Three elegant private event spaces at Bleu Provence for weddings, corporate events, receptions, and private celebrations in Naples, FL.",
      maximumAttendeeCapacity: 200,
      image: [
        { "@id": `${SPACES_URL}#image-venue-16x9` },
        { "@id": `${SPACES_URL}#image-venue-4x3` },
        { "@id": `${SPACES_URL}#image-venue-1x1` },
      ],
      containedInPlace: {
        "@id": `${SITE_URL}/#restaurant`,
      },
      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "Complimentary Valet Parking",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Private Event Service Staff",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Round Tables for 6 to 10 Guests",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "White Tablecloths",
          value: true,
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Professional Tableware and Glassware",
          value: true,
        },
      ],
      containsPlace: [
        {
          "@type": "MeetingRoom",
          "@id": `${SPACES_URL}#main-dining-room`,
          name: "The Main Dining Room",
          description:
            "Elegant dining room overlooking the outdoor garden and the restaurant kitchen. Ideal for private luncheons, receptions, and celebrations.",
          image: [
            { "@id": `${SPACES_URL}#image-venue-16x9` },
            { "@id": `${SPACES_URL}#image-venue-4x3` },
            { "@id": `${SPACES_URL}#image-venue-1x1` },
          ],
          containedInPlace: {
            "@id": `${SPACES_URL}#venue`,
          },
        },
        {
          "@type": "EventVenue",
          "@id": `${SPACES_URL}#crayton-room`,
          name: "The Crayton Room",
          description:
            "Open-air event space with views of Crayton Cove, perfect for private dinners, receptions, and special gatherings.",
          image: [
            {
              "@type": "ImageObject",
              "@id": `${SPACES_URL}#image-crayton-16x9`,
              url: `${SITE_URL}/images/schema/crayton-room/crayton-room-16x9.jpg`,
              contentUrl: `${SITE_URL}/images/schema/crayton-room/crayton-room-16x9.jpg`,
              width: 1899,
              height: 1068,
              caption: "The Crayton Room at Bleu Provence",
            },
            {
              "@type": "ImageObject",
              "@id": `${SPACES_URL}#image-crayton-4x3`,
              url: `${SITE_URL}/images/schema/crayton-room/crayton-room-4x3.jpg`,
              contentUrl: `${SITE_URL}/images/schema/crayton-room/crayton-room-4x3.jpg`,
              width: 1900,
              height: 1425,
              caption: "The Crayton Room at Bleu Provence",
            },
            {
              "@type": "ImageObject",
              "@id": `${SPACES_URL}#image-crayton-1x1`,
              url: `${SITE_URL}/images/schema/crayton-room/crayton-room-1x1.jpg`,
              contentUrl: `${SITE_URL}/images/schema/crayton-room/crayton-room-1x1.jpg`,
              width: 1425,
              height: 1425,
              caption: "The Crayton Room at Bleu Provence",
            },
          ],
          containedInPlace: {
            "@id": `${SPACES_URL}#venue`,
          },
        },
        {
          "@type": "MeetingRoom",
          "@id": `${SPACES_URL}#wine-room`,
          name: "The Wine Cellar",
          alternateName: "Wine Room",
          description:
            "Intimate wine cellar surrounded by an award-winning collection of more than 3,000 bottles, ideal for wine tastings and private dinners.",
          image: [
            {
              "@type": "ImageObject",
              "@id": `${SPACES_URL}#image-wine-16x9`,
              url: `${SITE_URL}/images/schema/wine-room/wine-room-16x9.jpg`,
              contentUrl: `${SITE_URL}/images/schema/wine-room/wine-room-16x9.jpg`,
              width: 1600,
              height: 900,
              caption: "The Wine Cellar at Bleu Provence",
            },
            {
              "@type": "ImageObject",
              "@id": `${SPACES_URL}#image-wine-4x3`,
              url: `${SITE_URL}/images/schema/wine-room/wine-room-4x3.jpg`,
              contentUrl: `${SITE_URL}/images/schema/wine-room/wine-room-4x3.jpg`,
              width: 1600,
              height: 1200,
              caption: "The Wine Cellar at Bleu Provence",
            },
            {
              "@type": "ImageObject",
              "@id": `${SPACES_URL}#image-wine-1x1`,
              url: `${SITE_URL}/images/schema/wine-room/wine-room-1x1.jpg`,
              contentUrl: `${SITE_URL}/images/schema/wine-room/wine-room-1x1.jpg`,
              width: 1600,
              height: 1600,
              caption: "The Wine Cellar at Bleu Provence",
            },
          ],
          containedInPlace: {
            "@id": `${SPACES_URL}#venue`,
          },
        },
      ],
    },

    // ── Booking Service ─────────────────────────────────────
    {
      "@type": "Service",
      "@id": `${SPACES_URL}#event-service`,
      name: "Private Event Booking at Bleu Provence",
      description:
        "Host weddings, corporate events, private dinners, galas, and celebrations in the elegant event spaces of Bleu Provence.",
      provider: {
        "@id": `${SITE_URL}/#restaurant`,
      },
      serviceType: "Private Event Hosting",
      areaServed: {
        "@type": "City",
        name: "Naples, FL",
        sameAs: "https://en.wikipedia.org/wiki/Naples,_Florida",
      },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: SPACES_URL,
        servicePhone: {
          "@type": "ContactPoint",
          telephone: "+1-239-261-8239",
          contactType: "reservations",
          availableLanguage: ["English", "French"],
        },
      },
      offers: {
        "@id": `${SPACES_URL}#booking-offer`,
      },
    },

    // ── Offer ───────────────────────────────────────────────
    {
      "@type": "Offer",
      "@id": `${SPACES_URL}#booking-offer`,
      name: "Private Event Space Reservation",
      description:
        "Full buyout, partial buyout, or private room reservation for events at Bleu Provence. Custom pricing available upon request.",
      url: SPACES_URL,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "USD",
        description:
          "Custom food and beverage minimum based on event date and guest count.",
      },
      availability: "https://schema.org/LimitedAvailability",
      itemOffered: {
        "@id": `${SPACES_URL}#event-service`,
      },
      offeredBy: {
        "@id": `${SITE_URL}/#restaurant`,
      },
    },

    createWebPageSchema({
      url: SPACES_URL,
      name: PAGE_SEO.spaces.title,
      description: PAGE_SEO.spaces.description,
      mainEntityId: `${SPACES_URL}#venue`,
      breadcrumbId: `${SPACES_URL}#breadcrumb`,
      primaryImageId: `${SPACES_URL}#image-venue-16x9`,
    }),

    createBreadcrumbSchema(`${SPACES_URL}#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "Private Event Spaces", item: SPACES_URL },
    ]),
  ],
};
