import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "./schema-constants";

const FARM_URL = `${SITE_URL}/farm`;

export const farmSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    {
      "@type": ["Place", "Organization"],
      "@id": `${FARM_URL}#farm`,
      additionalType: "https://www.wikidata.org/entity/Q131596",
      name: "Sanctuary Organic Farm",
      url: FARM_URL,
      mainEntityOfPage: {
        "@id": `${FARM_URL}#webpage`,
      },
      parentOrganization: {
        "@id": `${SITE_URL}/#restaurant`,
      },
      description:
        "A 65-acre organic farm in Corkscrew Swamp, Florida, cultivating fresh vegetables, fruits, herbs, and eggs exclusively for Bleu Provence restaurant. The farm follows natural and sustainable farming methods in harmony with the surrounding ecosystem.",
      image: [
        {
          "@type": "ImageObject",
          "@id": `${FARM_URL}#primaryimage`,
          url: `${SITE_URL}/images/schema/farm/famille_cariot_16x9.jpg`,
          contentUrl: `${SITE_URL}/images/schema/farm/famille_cariot_16x9.jpg`,
          width: 1200,
          height: 675,
          caption: "The Cariot Family at Sanctuary Organic Farm",
        },
        {
          "@type": "ImageObject",
          "@id": `${FARM_URL}#famille_cariot_4x3`,
          url: `${SITE_URL}/images/schema/farm/famille_cariot_4x3.jpg`,
          contentUrl: `${SITE_URL}/images/schema/farm/famille_cariot_4x3.jpg`,
          width: 1200,
          height: 900,
          caption: "The Cariot Family at Sanctuary Organic Farm",
        },
        {
          "@type": "ImageObject",
          "@id": `${FARM_URL}#famille_cariot_1x1`,
          url: `${SITE_URL}/images/schema/farm/famille_cariot_1x1.jpg`,
          contentUrl: `${SITE_URL}/images/schema/farm/famille_cariot_1x1.jpg`,
          width: 1200,
          height: 1200,
          caption: "The Cariot Family at Sanctuary Organic Farm",
        },
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Naples",
        addressRegion: "FL",
        postalCode: "34120",
        addressCountry: "US",
      },
      containedInPlace: {
        "@type": "Place",
        name: "Corkscrew Swamp, Naples, FL",
      },
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "Farm Size",
          value: 65,
          unitCode: "ACR",
          unitText: "acres",
        },
        {
          "@type": "PropertyValue",
          name: "Farming Method",
          value: "Organic, permaculture, sustainable, natural",
        },
        {
          "@type": "PropertyValue",
          name: "Produce",
          value:
            "Organic Vegetables, Fresh Fruits (papayas, passionfruit, berries), Fresh Herbs (basil, thyme, rosemary), and Free-range Farm-Fresh Eggs grown exclusively for Bleu Provence restaurant",
        },
      ],
    },
    createWebPageSchema({
      url: FARM_URL,
      name: "Our Farm | Bleu Provence | Sustainable Agriculture",
      description:
        "Discover our 65-acre farm in Corkscrew Swamp, where we grow organic produce for Bleu Provence using natural farming methods in harmony with nature.",
      mainEntityId: `${FARM_URL}#farm`,
      breadcrumbId: `${FARM_URL}#breadcrumb`,
      primaryImageId: `${FARM_URL}#primaryimage`,
    }),
    createBreadcrumbSchema(`${FARM_URL}#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "Our Farm", item: FARM_URL },
    ]),
  ],
};
