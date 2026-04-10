import { restaurantSchema } from "./schema-constants";

const recipeItems = [
  {
    "@type": "ListItem",
    position: 1,
    url: "https://www.bleuprovencenaples.com/recipes/lysielle-provencal-ratatouille",
  },
  {
    "@type": "ListItem",
    position: 2,
    url: "https://www.bleuprovencenaples.com/recipes/lysielle-classic-quiche-lorraine",
  },
  {
    "@type": "ListItem",
    position: 3,
    url: "https://www.bleuprovencenaples.com/recipes/artisanal-black-olive-provencal-tapenade",
  },
  {
    "@type": "ListItem",
    position: 4,
    url: "https://www.bleuprovencenaples.com/recipes/lysielle-lavender-creme-brulee",
  },
];

export const recipesSchema = {
  "@context": "https://schema.org",
  "@graph": [

    // ───────────────────────────────────────────
    // 1. CollectionPage
    // ───────────────────────────────────────────
    {
      "@type": "CollectionPage",
      "@id": "https://www.bleuprovencenaples.com/recipes/#page",
      name: "Recipes | Bleu Provence Naples",
      description:
        "Explore our exclusive Provençal recipes, culinary tips, and signature dishes from Bleu Provence.",
      url: "https://www.bleuprovencenaples.com/recipes",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#website"
      },
      about: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant",
      },
      mainEntity: {
        "@id": "https://www.bleuprovencenaples.com/recipes/#list"
      }
    },

    // ───────────────────────────────────────────
    // 2. ItemList
    // ───────────────────────────────────────────
    {
      "@type": "ItemList",
      "@id": "https://www.bleuprovencenaples.com/recipes/#list",
      name: "Bleu Provence Recipes",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: recipeItems.length,
      itemListElement: recipeItems,
    },

    // ───────────────────────────────────────────
    // 3. Restaurant
    // ───────────────────────────────────────────
    restaurantSchema,

    // ───────────────────────────────────────────
    // 4. BreadcrumbList
    // ───────────────────────────────────────────
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.bleuprovencenaples.com/recipes/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.bleuprovencenaples.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Recipes",
          item: "https://www.bleuprovencenaples.com/recipes"
        }
      ]
    }
  ]
};
