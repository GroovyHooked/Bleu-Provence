export const doverSoleSchema = {
  "@context": "https://schema.org",
  "@type": "EventSeries",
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
    name: "Bleu Provence",
    url: "https://www.bleuprovencenaples.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1234 8th Street South",
      addressLocality: "Naples",
      addressRegion: "FL",
      postalCode: "34102",
      addressCountry: "US"
    },
    telephone: "(239) 261-8239"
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
