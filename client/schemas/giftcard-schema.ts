import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "./schema-constants";

const GIFTCARD_URL = `${SITE_URL}/giftcard`;

const giftCardReturnPolicy = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "US",
  returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
};

export const giftCardSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    createWebPageSchema({
      url: GIFTCARD_URL,
      name: "Bleu Provence | Gift Card",
      description:
        "Bleu Provence gift cards capture the spirit of Provence with flexible digital and physical options for every celebration.",
      mainEntityId: `${GIFTCARD_URL}#product`,
      breadcrumbId: `${GIFTCARD_URL}#breadcrumb`,
      primaryImageId: `${GIFTCARD_URL}#gift-card-16x9`,
    }),
    {
      "@type": "Product",
      "@id": `${GIFTCARD_URL}#product`,
      name: "Bleu Provence Gift Card",
      url: GIFTCARD_URL,
      mainEntityOfPage: {
        "@id": `${GIFTCARD_URL}#webpage`,
      },
      description:
        "Elegant digital or physical gift cards for an unforgettable dining experience at Bleu Provence, a refined French restaurant in Naples, Florida. Perfect for birthdays, anniversaries, and special occasions.",
      image: [
        {
          "@type": "ImageObject",
          "@id": `${GIFTCARD_URL}#gift-card-16x9`,
          url: `${SITE_URL}/images/schema/giftcard/gifcard-16x9.jpg`,
          contentUrl: `${SITE_URL}/images/schema/giftcard/gifcard-16x9.jpg`,
          width: 1900,
          height: 1069,
          caption: "Gift Card at Bleu Provence",
        },
        {
          "@type": "ImageObject",
          "@id": `${GIFTCARD_URL}#gift-card-4x3`,
          url: `${SITE_URL}/images/schema/giftcard/gifcard-4x3.jpg`,
          contentUrl: `${SITE_URL}/images/schema/giftcard/gifcard-4x3.jpg`,
          width: 1900,
          height: 1425,
          caption: "Gift Card at Bleu Provence",
        },
        {
          "@type": "ImageObject",
          "@id": `${GIFTCARD_URL}#gift-card-1x1`,
          url: `${SITE_URL}/images/schema/giftcard/gifcard-1x1.jpg`,
          contentUrl: `${SITE_URL}/images/schema/giftcard/gifcard-1x1.jpg`,
          width: 1200,
          height: 1200,
          caption: "Gift Card at Bleu Provence",
        },
      ],
      brand: {
        "@type": "Brand",
        "@id": `${SITE_URL}/#brand`,
        name: "Bleu Provence",
      },
      category: "Restaurant Gift Card",
      sku: "BP-GIFTCARD",
      offers: {
        "@type": "AggregateOffer",
        "@id": `${GIFTCARD_URL}#offers`,
        lowPrice: 5,
        highPrice: 500,
        priceCurrency: "USD",
        offerCount: 2,
        availability: "https://schema.org/InStock",
        seller: {
          "@id": `${SITE_URL}/#restaurant`,
        },
        offers: [
          {
            "@type": "Offer",
            "@id": `${GIFTCARD_URL}#digital-offer`,
            name: "Digital Gift Card",
            description:
              "Delivered instantly via email. Redeemable at Bleu Provence. No expiration date.",
            url: "https://order.toasttab.com/egiftcards/bleu-provence",
            price: 5,
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              minPrice: 5,
              maxPrice: 500,
              description: "Choose any amount between $5 and $500",
            },
            itemCondition: "https://schema.org/NewCondition",
            availability: "https://schema.org/InStock",
            availableDeliveryMethod:
              "https://schema.org/DeliveryModeDirectDownload",
            hasMerchantReturnPolicy: giftCardReturnPolicy,
            seller: {
              "@id": `${SITE_URL}/#restaurant`,
            },
          },
          {
            "@type": "Offer",
            "@id": `${GIFTCARD_URL}#physical-offer`,
            name: "Physical Gift Card",
            description:
              "Available for purchase at Bleu Provence restaurant or mailed upon request. No expiration date.",
            url: GIFTCARD_URL,
            price: 5,
            priceCurrency: "USD",
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              minPrice: 5,
              maxPrice: 500,
              description: "Choose any amount between $5 and $500",
            },
            itemCondition: "https://schema.org/NewCondition",
            availability: "https://schema.org/InStoreOnly",
            availableAtOrFrom: {
              "@id": `${SITE_URL}/#restaurant`,
            },
            hasMerchantReturnPolicy: giftCardReturnPolicy,
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: {
                "@type": "MonetaryAmount",
                value: 0,
                currency: "USD",
              },
              shippingDestination: {
                "@type": "DefinedRegion",
                addressCountry: "US",
              },
            },
            seller: {
              "@id": `${SITE_URL}/#restaurant`,
            },
          },
        ],
      },
    },
    createBreadcrumbSchema(`${GIFTCARD_URL}#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "Gift Cards", item: GIFTCARD_URL },
    ]),
  ],
};
