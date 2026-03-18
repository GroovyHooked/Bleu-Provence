import { businessSchema } from "./business-schema";

export const doverSoleSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#event",
  name: "Chef Gaspard's Signature Dover Sole Meunière",
  description: "Served with potato purée and seasonal fish vegetables, finished with a lemon caper sauce that highlights the fish's delicate sweetness. Every Friday evening while fresh Dover sole is available.",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  startDate: "2026-01-01",
  endDate: "2026-04-15",
  image: "https://www.bleuprovencenaples.com/images/blog/dover_sole.webp",
  organizer: {
    "@id": businessSchema["@id"],
    url: businessSchema.url,
    name: businessSchema.name,
  },
  location: {
     "@type": "Place",
     name: businessSchema.name,
     address: businessSchema.address,
     url: businessSchema.url,
  },
  eventSchedule: {
    "@type": "Schedule",
    repeatFrequency: "P1W",
    byDay: "https://schema.org/Friday",
    startTime: "19:00",
    endTime: "22:00",
    startDate: "2026-01-01",
    endDate: "2026-04-15"
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    validFrom: "2026-01-01",
    validThrough: "2026-04-15",
    url: "https://www.bleuprovencenaples.com/blog/dover-sole",
    priceCurrency: "USD",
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
    name: "Bleu Provence Bar Team",
    affiliation: {
      "@id": businessSchema["@id"]
    }
  },
  location: {
     "@id": businessSchema["@id"]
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
    name: "Chef Gaspard Toulouppe",
    affiliation: {
      "@id": businessSchema["@id"]
    }
  },
  location: {
    "@id": businessSchema["@id"]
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
