import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  createBreadcrumbSchema,
} from "./schema-constants";

const RECIPES_URL = `${SITE_URL}/recipes`;

const recipeItems = [
  {
    "@type": "ListItem",
    position: 1,
    name: "Rouget with Black Olive Tapenade, Crushed Potatoes & Sauce Vierge",
    url: `${RECIPES_URL}/rouget-black-olive-tapenade-sauce-vierge`,
  },
  {
    "@type": "ListItem",
    position: 2,
    name: "Coq au Vin de la Maison: A Timeless French Bistro Classic",
    url: `${RECIPES_URL}/coq-au-vin`,
  },
  {
    "@type": "ListItem",
    position: 3,
    name: "Boeuf Bourguignon: A Classic French Red Wine Stew",
    url: `${RECIPES_URL}/boeuf-bourguignon`,
  },
  {
    "@type": "ListItem",
    position: 4,
    name: "Gratin Dauphinois: A Classic French Potato Gratin",
    url: `${RECIPES_URL}/gratin-dauphinois`,
  },
  {
    "@type": "ListItem",
    position: 5,
    name: "Lysielle's Chilled Tomato Soup with Avocado Coulis",
    url: `${RECIPES_URL}/chilled-tomato-soup`,
  },
  {
    "@type": "ListItem",
    position: 6,
    name: "Lysielle's Lavender Crème Brûlée",
    url: `${RECIPES_URL}/lysielle-lavender-creme-brulee`,
  },
  {
    "@type": "ListItem",
    position: 7,
    name: "Lysielle's Provençal Ratatouille",
    url: `${RECIPES_URL}/lysielle-provencal-ratatouille`,
  },
  {
    "@type": "ListItem",
    position: 8,
    name: "Lysielle's Classic Quiche Lorraine",
    url: `${RECIPES_URL}/lysielle-classic-quiche-lorraine`,
  },
  {
    "@type": "ListItem",
    position: 9,
    name: "Artisanal Black Olive Provençal Tapenade",
    url: `${RECIPES_URL}/artisanal-black-olive-provencal-tapenade`,
  },
];

export const recipesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    {
      "@type": "CollectionPage",
      "@id": `${RECIPES_URL}#webpage`,
      name: "French & Provençal Recipes | Bleu Provence Naples",
      description:
        "Cook authentic French & Provençal recipes from Bleu Provence in Naples, FL—from Boeuf Bourguignon and Coq au Vin to Ratatouille, Tapenade, and Lavender Crème Brûlée.",
      url: RECIPES_URL,
      inLanguage: "en-US",
      isPartOf: {
        "@id": `${SITE_URL}/#website`,
      },
      about: {
        "@id": `${SITE_URL}/#restaurant`,
      },
      breadcrumb: {
        "@id": `${RECIPES_URL}#breadcrumb`,
      },
      mainEntity: {
        "@id": `${RECIPES_URL}#item-list`,
      },
    },
    {
      "@type": "ItemList",
      "@id": `${RECIPES_URL}#item-list`,
      name: "Bleu Provence Recipes",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: recipeItems.length,
      itemListElement: recipeItems,
    },
    createBreadcrumbSchema(`${RECIPES_URL}#breadcrumb`, [
      { name: "Home", item: `${SITE_URL}/` },
      { name: "Recipes", item: RECIPES_URL },
    ]),
  ],
};
