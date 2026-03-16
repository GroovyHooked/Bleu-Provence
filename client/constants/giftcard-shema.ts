export const giftCardSchema = {
  "@context": "https://schema.org",
  "@type": "Offer",
  "@id": "https://www.bleuprovencenaples.com/giftcard#offer",
  name: "Bleu Provence Gift Card",
  description: "Elegant digital or physical gift cards without expiration date for Provençal cuisine, 3,000+ wines, and family bistro experiences. Perfect for birthdays, anniversaries, holidays. Redeemable at Bleu Provence restaurant in Naples, FL.",
  priceSpecification: {
    "@type": "PriceSpecification",
    eligibleAmount: {
      "@type": "MonetaryAmount",
      minValue: 5,
      maxValue: 500,
      currency: "USD"
    },
    priceCurrency: "USD"
  },
  availability: "https://schema.org/InStock",
  url: "https://www.bleuprovencenaples.com/giftcard",
  seller: {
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
    telephone: "(239) 261-8239",
    email: "bleuprovencenaples@hotmail.com"
  },
  areaServed: {
    "@type": "Place",
    name: "Naples, Florida"
  },
  purchaseEndpoint: {
    "@type": "URL",
    url: "https://order.toasttab.com/egiftcards/bleu-provence"
  },
  offers: [
    {
      "@type": "Offer",
      name: "Digital Gift Card",
      availability: "https://schema.org/OnlineOnly"
    },
    {
      "@type": "Offer",
      name: "Physical Gift Card",
      availability: "https://schema.org/InStoreOnly"
    }
  ],
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.bleuprovencenaples.com/giftcard"
  },
  keywords: "Bleu Provence gift card, Naples restaurant gift, French dining voucher, holiday gift, gift card Naples no expiry"
};
