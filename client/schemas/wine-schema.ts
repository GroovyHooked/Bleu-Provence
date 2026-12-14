import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  restaurantAddress,
  restaurantGeo,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "./schema-constants";

const WINE_URL = `${SITE_URL}/wine`;

export const wineSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    {
      "@type": "ImageObject",
      "@id": `${WINE_URL}#primaryimage`,
      url: `${SITE_URL}/images/schema/wine-room/wine-room-16x9.jpg`,
      contentUrl: `${SITE_URL}/images/schema/wine-room/wine-room-16x9.jpg`,
      width: 1600,
      height: 900,
      caption: "Bleu Provence Wine Cellar in Old Naples, Florida",
    },
    {
      "@type": "Service",
      "@id": `${WINE_URL}#wine-cellar`,
      name: "Bleu Provence Wine Cellar & Private Wine Tastings",
      url: WINE_URL,
      description:
        "An 11-time consecutive Wine Spectator Grand Award cellar in Old Naples featuring more than 3,000 wine references, organic Provençal domaines, sommelier pairings, and private cellar tastings.",
      serviceType: "Wine Cellar & Private Wine Tastings",
      provider: {
        "@id": `${SITE_URL}/#restaurant`,
      },
      areaServed: {
        "@type": "City",
        name: "Naples, FL",
        sameAs: "https://en.wikipedia.org/wiki/Naples,_Florida",
      },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: WINE_URL,
        serviceLocation: {
          "@type": "Place",
          name: "Bleu Provence Wine Cellar",
          address: restaurantAddress,
          geo: restaurantGeo,
        },
        servicePhone: {
          "@type": "ContactPoint",
          telephone: "+1-239-261-8239",
          contactType: "reservations",
          availableLanguage: ["English", "French"],
        },
      },
    },
    createWebPageSchema({
      url: WINE_URL,
      name: "Award-Winning Wine Cellar & Wine Tasting in Naples, FL | Bleu Provence",
      description:
        "Explore Bleu Provence's 3,000+ bottle wine cellar in Old Naples—an 11-time consecutive Wine Spectator Grand Award winner featuring rare vintages, organic Provençal wines, and private tastings.",
      mainEntityId: `${WINE_URL}#wine-cellar`,
      breadcrumbId: `${WINE_URL}#breadcrumb`,
      primaryImageId: `${WINE_URL}#primaryimage`,
    }),
    createBreadcrumbSchema(`${WINE_URL}#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "Wine Cellar", item: WINE_URL },
    ]),
  ],
};
