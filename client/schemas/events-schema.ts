import { breadcrumbSchema, webpageSchema } from "./articles-schema";
import { restaurantSchema } from "./recipes-schema";

export const doverSoleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbSchema(
      "dover-sole",
      "Chef Gaspard’s Signature Dover Sole Meunière – Fridays This Season"
    ),
    webpageSchema(
      "blog",
      "Chef Gaspard’s Signature Dover Sole Meunière – Fridays This Season",
      "Every Friday evening, Chef Gaspard presents his signature Dover Sole Meunière — served with potato purée, seasonal vegetables and a lemon caper sauce.",
      "dover-sole",
      "event"
    ),
    restaurantSchema,
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#image",
      url: "https://www.bleuprovencenaples.com/images/blog/dover_sole.webp",
      contentUrl:
        "https://www.bleuprovencenaples.com/images/blog/dover_sole.webp",
      width: 640,
      height: 427
    },
    {
      "@type": "FoodEvent",
      "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#event",
      name: "Chef Gaspard's Signature Dover Sole Meunière",
      description:
        "Served with potato purée and seasonal fish vegetables, finished with a lemon caper sauce that highlights the fish's delicate sweetness. Every Friday evening while fresh Dover sole is available.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: "https://www.bleuprovencenaples.com/blog/dover-sole",
      startDate: "2026-01-01T17:00:00-05:00",
      endDate: "2026-04-15T22:00:00-04:00",
      image: {
        "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#image"
      },
      organizer: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      location: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1W",
        byDay: "https://schema.org/Friday",
        startDate: "2026-01-01",
        startTime: "17:00:00",
        endDate: "2026-04-15",
        endTime: "22:00:00",
        scheduleTimezone: "America/New_York"
      },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        validFrom: "2026-01-01",
        validThrough: "2026-04-15",
        url: "https://www.bleuprovencenaples.com/blog/dover-sole",
        priceCurrency: "USD",
        description:
          "No cover charge — Dover Sole dish available for purchase at market price during Friday dinner service."
      },
      inLanguage: "en-US",
      typicalAgeRange: "18+"
    },
  ],
};

export const happyHourSchema = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbSchema(
      "happy-hour",
      "Exclusive Happy Hour: Joie de Vivre at Bleu Provence"
    ),
    webpageSchema(
      "blog",
      "Exclusive Happy Hour: Joie de Vivre at Bleu Provence",
      "Daily ritual at the bar from 5pm to 6pm: $10 featured glasses of wine, $12 specialty cocktails and small bites. French elegance meets discreet conviviality.",
      "happy-hour",
      "event"
    ),
    restaurantSchema,
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#image",
      url: "https://www.bleuprovencenaples.com/images/blog/happy-hour.webp",
      contentUrl:
        "https://www.bleuprovencenaples.com/images/blog/happy-hour.webp",
      width: 800,
      height: 533
    },
    {
      "@type": "FoodEvent",
      "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#event",
      name: "Exclusive Happy Hour at Bleu Provence",
      description:
        "Daily ritual at the bar from 5 pm to 6 pm: $10 featured glasses of wine, $12 specialty cocktails and small bites. French elegance meets discreet conviviality.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: "https://www.bleuprovencenaples.com/blog/happy-hour",
      startDate: "2026-01-01T17:00:00-05:00",
      endDate: "2026-12-31T18:00:00-05:00",
      image: {
        "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#image"
      },
      organizer: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      location: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1D",
        byDay: [
          "https://schema.org/Monday",
          "https://schema.org/Tuesday",
          "https://schema.org/Wednesday",
          "https://schema.org/Thursday",
          "https://schema.org/Friday",
          "https://schema.org/Saturday",
          "https://schema.org/Sunday",
        ],
        startTime: "17:00:00",
        endTime: "18:00:00",
        startDate: "2026-01-01",
        endDate: "2026-12-31",
        scheduleTimezone: "America/New_York"
      },
      offers: [
        {
          "@type": "Offer",
          name: "Featured Glass of Wine",
          price: "10",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          validFrom: "2026-01-01",
          validThrough: "2026-12-31",
          url: "https://www.bleuprovencenaples.com/blog/happy-hour"
        },
        {
          "@type": "Offer",
          name: "Specialty Cocktail or Small Bite",
          price: "12",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          validFrom: "2026-01-01",
          validThrough: "2026-12-31",
          url: "https://www.bleuprovencenaples.com/blog/happy-hour"
        },
      ],
      inLanguage: "en-US",
      typicalAgeRange: "21+"
    },
  ],
};

export const earlyDiningSchema = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbSchema("early-dining", "Discover Early Dining at Bleu Provence"),
    webpageSchema(
      "blog",
      "Discover Early Dining at Bleu Provence",
      "Join us daily from 5 to 6 pm and enjoy 20% off the entire menu at Bleu Provence, Naples' French fine dining destination.",
      "early-dining",
      "event"
    ),
    restaurantSchema,
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/early-dining#image",
      url: "https://www.bleuprovencenaples.com/images/blog/early-dining.webp",
      contentUrl:
        "https://www.bleuprovencenaples.com/images/blog/early-dining.webp",
      width: 648,
      height: 356
    },
    {
      "@type": "FoodEvent",
      "@id": "https://www.bleuprovencenaples.com/blog/early-dining#event",
      name: "Discover Early Dining at Bleu Provence",
      description:
        "Every day from 5 pm to 6 pm, enjoy 20% off the entire menu. A refined French dining experience at a gentler pace, before the evening rush.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: "https://www.bleuprovencenaples.com/blog/early-dining",
      startDate: "2026-01-01T17:00:00-05:00",
      endDate: "2026-12-31T18:00:00-05:00",
      image: {
        "@id": "https://www.bleuprovencenaples.com/blog/early-dining#image"
      },
      organizer: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      location: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1D",
        byDay: [
          "https://schema.org/Monday",
          "https://schema.org/Tuesday",
          "https://schema.org/Wednesday",
          "https://schema.org/Thursday",
          "https://schema.org/Friday",
          "https://schema.org/Saturday",
          "https://schema.org/Sunday"
        ],
        startTime: "17:00:00",
        endTime: "18:00:00",
        startDate: "2026-01-01",
        endDate: "2026-12-31",
        scheduleTimezone: "America/New_York"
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
      },
      inLanguage: "en-US",
      typicalAgeRange: "18+"
    }
  ]
};


export const beefWellingtonEventSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ── BreadcrumbList ──────────────────────────────────────
    breadcrumbSchema("beef-wellington", "Chef Gaspard's Wagyu Beef Wellington Returns | March 29, 2026"),

    // ── WebPage ─────────────────────────────────────────────
    webpageSchema(
      "blog", 
      "Chef Gaspard's Wagyu Beef Wellington Returns | March 29, 2026", 
      "Experience the culinary artistry of Beef Wellington, a timeless French classic, prepared with the finest ingredients and served with seasonal accompaniments. A special event at Bleu Provence.", 
      "beef-wellington",
      "event"
    ),
    restaurantSchema,
    // ── ImageObject 1 ─────────────────────────────────────────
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

    // ── Event ───────────────────────────────────────────────
    {
      "@type": "FoodEvent",
      "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#event",
      name: "Chef Gaspard's Wagyu Beef Wellington Returns",
      description:
        "Experience the culinary artistry of Beef Wellington, a timeless French classic, prepared with the finest ingredients and served with seasonal accompaniments. A special event at Bleu Provence.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: "https://www.bleuprovencenaples.com/blog/beef-wellington",
      image: [
        {
          "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#primaryimage"
        },
        {
          "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image2"
        },
        {
          "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image3"
        }
      ],
      startDate: "2026-03-29T17:00:00-05:00",
      endDate: "2026-03-29T22:00:00-05:00",
      organizer: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      location: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        validFrom: "2026-03-22",
        validThrough: "2026-03-29",
        url: "https://www.resy.com/cities/naples-fl/venues/bleu-provence",
        price: 71.99,
        priceCurrency: "USD",
      },
      inLanguage: "en-US",
      typicalAgeRange: "18+"
    }
  ]
}
  