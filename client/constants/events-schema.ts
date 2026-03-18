import { businessSchema } from "./business-schema";

export const doverSoleSchema = {
  "@context": "https://schema.org",
  "@type": "EventSeries",
  "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#event",
  name: "Chef Gaspard's Signature Dover Sole Meunière",
  description: "Served with potato purée and seasonal fish vegetables, finished with a lemon caper sauce that highlights the fish's delicate sweetness. Every Friday evening while fresh Dover sole is available.",
  startDate: "2026-01-01",
  endDate: "2026-04-15",
  previousStartDate: "2025-01-01",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  performer: {
    "@type": "Person",
    name: "Chef Gaspard"
  },
  location: {
    "@type": "Restaurant",
    name: businessSchema.name,
    url: businessSchema.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessSchema.address.streetAddress,
      addressLocality: businessSchema.address.addressLocality,
      addressRegion: businessSchema.address.addressRegion,
      postalCode: businessSchema.address.postalCode,
      addressCountry: businessSchema.address.addressCountry
    },
    telephone: businessSchema.telephone,
    servesCuisine: businessSchema.servesCuisine,
    priceRange: businessSchema.priceRange,
    image: businessSchema.image,
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://www.bleuprovencenaples.com/blog/dover-sole"
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.bleuprovencenaples.com/blog/dover-sole"
  }
};

export const happyHourSchema = {
  "@context": "https://schema.org",
  "@type": "EventSeries",
  "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#event",
  name: "Exclusive Happy Hour at Bleu Provence",
  description: "Daily ritual at the bar from 5pm to 6pm: $10 featured glasses of wine, $12 specialty cocktails and small bites. French elegance meets discreet conviviality.",
  eventSchedule: {
    "@type": "Schedule",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    repeatFrequency: "P1D",
    startTime: "17:00:00",
    endTime: "18:00:00"
  },
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  performer: {
    "@type": "Organization",
    name: "Bleu Provence Bar Team"
  },
  location: {
    "@type": "Restaurant",
    name: businessSchema.name,
    url: businessSchema.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessSchema.address.streetAddress,
      addressLocality: businessSchema.address.addressLocality,
      addressRegion: businessSchema.address.addressRegion,
      postalCode: businessSchema.address.postalCode,
      addressCountry: businessSchema.address.addressCountry
    },
    telephone: businessSchema.telephone,
    servesCuisine: businessSchema.servesCuisine,
    priceRange: businessSchema.priceRange,
    image: businessSchema.image,
  },
  offers: {
    "@type": "Offer",
    priceSpecification: [
      { "@type": "UnitPriceSpecification", price: 10, name: "Featured Glasses of Wine" },
      { "@type": "UnitPriceSpecification", price: 12, name: "Featured Cocktails & Small Bites" }
    ],
    availability: "https://schema.org/InStock",
    url: "https://www.bleuprovencenaples.com/blog/happy-hour"
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.bleuprovencenaples.com/blog/happy-hour"
  }
};

export const earlyDiningSchema = {
  "@context": "https://schema.org",
  "@type": "EventSeries",
  "@id": "https://www.bleuprovencenaples.com/blog/early-dining#event",
  name: "Early Dining Special at Bleu Provence",
  description: "Daily from 5pm to 6pm: 20% off the entire menu, every day",
  eventSchedule: {
    "@type": "Schedule",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    repeatFrequency: "P1D",
    startTime: "17:00:00",
    endTime: "18:00:00"
  },
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  performer: {
    "@type": "Person",
    name: "Chef Lysielle Cariot"
  },
  location: {
    "@type": "Restaurant",
    name: businessSchema.name,
    url: businessSchema.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessSchema.address.streetAddress,
      addressLocality: businessSchema.address.addressLocality,
      addressRegion: businessSchema.address.addressRegion,
      postalCode: businessSchema.address.postalCode,
      addressCountry: businessSchema.address.addressCountry
    },
    telephone: businessSchema.telephone,
    servesCuisine: businessSchema.servesCuisine,
    priceRange: businessSchema.priceRange,
    image: businessSchema.image,
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: "https://www.bleuprovencenaples.com/blog/early-dining"
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.bleuprovencenaples.com/blog/early-dining"
  }
};
