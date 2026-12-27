import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  authors,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "./schema-constants";

const buildRecipeGraph = ({
  slug,
  pageTitle,
  pageDescription,
  breadcrumbTitle,
  images,
  recipe,
  author = authors.lysielleCariot,
}: {
  slug: string;
  pageTitle: string;
  pageDescription: string;
  breadcrumbTitle: string;
  images: Array<{
    suffix: "primaryimage" | "image1" | "image2";
    path: string;
    width: number;
    height: number;
    caption: string;
  }>;
  recipe: Record<string, unknown>;
  author?: (typeof authors)[keyof typeof authors];
}) => {
  const url = `${SITE_URL}/recipes/${slug}`;
  const imageObjects = images.map((img) => ({
    "@type": "ImageObject",
    "@id": `${url}#${img.suffix}`,
    url: `${SITE_URL}${img.path}`,
    contentUrl: `${SITE_URL}${img.path}`,
    width: img.width,
    height: img.height,
    caption: img.caption,
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteRef,
      restaurantRef,
      author,
      ...imageObjects,
      {
        "@type": "Recipe",
        "@id": `${url}#recipe`,
        url,
        mainEntityOfPage: {
          "@id": `${url}#webpage`,
        },
        inLanguage: "en-US",
        author: {
          "@id": author["@id"],
        },
        publisher: {
          "@id": `${SITE_URL}/#restaurant`,
        },
        image: imageObjects.map((img) => ({ "@id": img["@id"] })),
        ...recipe,
      },
      createWebPageSchema({
        url,
        name: pageTitle,
        description: pageDescription,
        mainEntityId: `${url}#recipe`,
        breadcrumbId: `${url}#breadcrumb`,
        primaryImageId: `${url}#primaryimage`,
      }),
      createBreadcrumbSchema(`${url}#breadcrumb`, [
        { name: "Home", item: `${SITE_URL}/` },
        { name: "Recipes", item: `${SITE_URL}/recipes` },
        { name: breadcrumbTitle, item: url },
      ]),
    ],
  };
};

export const tapenadeSchema = buildRecipeGraph({
  slug: "artisanal-black-olive-provencal-tapenade",
  pageTitle: "Artisanal Black Olive Provençal Tapenade | Bleu Provence",
  pageDescription: "The Authentic Tapenade Recipe from Bleu Provence.",
  breadcrumbTitle: "Artisanal Black Olive Provençal Tapenade",
  images: [
    {
      suffix: "primaryimage",
      path: "/images/schema/tapenade/tapenade-16x9.jpg",
      width: 1722,
      height: 969,
      caption: "Artisanal Black Olive Provençal Tapenade",
    },
    {
      suffix: "image1",
      path: "/images/schema/tapenade/tapenade-4x3.jpg",
      width: 1722,
      height: 1292,
      caption: "Artisanal Black Olive Provençal Tapenade",
    },
    {
      suffix: "image2",
      path: "/images/schema/tapenade/tapenade-1x1.jpg",
      width: 1292,
      height: 1292,
      caption: "Artisanal Black Olive Provençal Tapenade",
    },
  ],
  recipe: {
    name: "Artisanal Black Olive Provençal Tapenade",
    description:
      "The authentic Provençal black olive tapenade recipe from Bleu Provence — a centuries-old family recipe made with Niçoise olives, capers, anchovies, garlic, and extra-virgin olive oil.",
    datePublished: "2025-11-29",
    prepTime: "PT15M",
    totalTime: "PT15M",
    recipeYield: ["4 servings", "4-6 servings"],
    recipeCategory: "Appetizer",
    recipeCuisine: "French",
    suitableForDiet: [
      "https://schema.org/GlutenFreeDiet",
      "https://schema.org/DairyFreeDiet",
    ],
    keywords:
      "Provençal tapenade, black olive tapenade, Niçoise olives, apéritif spread",
    recipeIngredient: [
      "2 cups pitted salted black olives (preferably Niçoise or Moroccan oil-cured)",
      "3 generous tablespoons capers, rinsed",
      "2 large garlic cloves, peeled",
      "6 best-quality anchovy fillets in olive oil",
      "3–4 fresh basil leaves",
      "Juice of 1 lemon",
      "Extra-virgin olive oil",
    ],
    recipeInstructions: [
      {
        "@type": "HowToSection",
        name: "Traditional Mortar Method (Recommended)",
        itemListElement: [
          {
            "@type": "HowToStep",
            name: "Pound garlic and capers",
            text: "Begin in a large mortar with 1 tablespoon of the rinsed capers and the garlic. Pound to a paste.",
          },
          {
            "@type": "HowToStep",
            name: "Add olives and anchovies",
            text: "Add a handful of olives and the anchovy fillets; continue pounding.",
          },
          {
            "@type": "HowToStep",
            name: "Incorporate remaining ingredients",
            text: "Incorporate the remaining capers and olives in stages, working until you achieve a coarse yet spreadable texture.",
          },
          {
            "@type": "HowToStep",
            name: "Add basil and lemon",
            text: "Tear in the basil leaves and stir in lemon juice to taste.",
          },
          {
            "@type": "HowToStep",
            name: "Adjust with olive oil",
            text: "Adjust with a thread of your finest Provençal olive oil if needed.",
          },
        ],
      },
      {
        "@type": "HowToSection",
        name: "Food Processor Method (Modern Alternative)",
        itemListElement: [
          {
            "@type": "HowToStep",
            name: "Combine main ingredients",
            text: "Combine the olives, capers, anchovies, and garlic in a food processor.",
          },
          {
            "@type": "HowToStep",
            name: "Pulse to desired consistency",
            text: "Pulse until the mixture reaches your preferred texture—from coarse to smooth.",
          },
          {
            "@type": "HowToStep",
            name: "Add fresh flavors",
            text: "Add the fresh basil leaves and lemon juice, pulsing briefly to combine.",
          },
          {
            "@type": "HowToStep",
            name: "Finish with olive oil",
            text: "Drizzle in olive oil while pulsing until the tapenade emulsifies slightly and reaches the desired consistency.",
          },
        ],
      },
    ],
    nutrition: {
      "@type": "NutritionInformation",
      servingSize: "2 tablespoons (30.05 grams)",
      calories: "47 calories",
      fatContent: "4.5 grams",
      saturatedFatContent: "0.57 grams",
      transFatContent: "0 grams",
      carbohydrateContent: "1.42 grams",
      fiberContent: "0.85 grams",
      sugarContent: "0.09 grams",
      proteinContent: "0.85 grams",
      sodiumContent: "324 mg",
    },
  },
});

export const quicheSchema = buildRecipeGraph({
  slug: "lysielle-classic-quiche-lorraine",
  pageTitle: "Lysielle's Classic Quiche Lorraine | Bleu Provence",
  pageDescription: "A timeless French delight, rich with family heritage.",
  breadcrumbTitle: "Lysielle's Classic Quiche Lorraine",
  images: [
    {
      suffix: "primaryimage",
      path: "/images/schema/quiche/quiche-16x9.jpg",
      width: 1900,
      height: 1069,
      caption: "Lysielle's Classic Quiche Lorraine",
    },
    {
      suffix: "image1",
      path: "/images/schema/quiche/quiche-4x3.jpg",
      width: 1689,
      height: 1267,
      caption: "Lysielle's Classic Quiche Lorraine",
    },
    {
      suffix: "image2",
      path: "/images/schema/quiche/quiche-1x1.jpg",
      width: 1267,
      height: 1267,
      caption: "Lysielle's Classic Quiche Lorraine",
    },
  ],
  recipe: {
    name: "Lysielle's Classic Quiche Lorraine",
    description:
      "A timeless French delight, rich with family heritage. Lysielle's classic Quiche Lorraine made with artisanal Comté and thick-cut bacon.",
    datePublished: "2026-02-10",
    prepTime: "PT45M",
    cookTime: "PT50M",
    totalTime: "PT1H35M",
    recipeYield: ["6 servings", "4-8 servings"],
    recipeCategory: "Main Course",
    recipeCuisine: "French",
    keywords:
      "Quiche Lorraine, Comté cheese quiche, pâte brisée, French savory tart",
    recipeIngredient: [
      "1 ½ cups all-purpose flour",
      "⅔ cup unsalted butter, at room temperature",
      "1 egg",
      "Pinch of salt",
      "7 oz thick-cut bacon, cut into small cubes",
      "6 large eggs",
      "2 cups heavy cream",
      "¼ lb Comté or other Alpine cheese, freshly grated",
      "Salt and pepper to taste",
    ],
    recipeInstructions: [
      {
        "@type": "HowToSection",
        name: "Prepare the Pâte Brisée",
        itemListElement: [
          {
            "@type": "HowToStep",
            name: "Make the dough",
            text: "Combine flour and salt. Crumble butter into flour. Add egg and mix until combined. Shape into a ball, wrap in plastic, and refrigerate for 30 minutes.",
          },
          {
            "@type": "HowToStep",
            name: "Roll and line the dish",
            text: "Roll dough to ⅛ inch thick on a floured surface. Line a buttered tart dish and refrigerate for 30 minutes. Preheat oven to 350°F (180°C).",
          },
          {
            "@type": "HowToStep",
            name: "Prebake the crust",
            text: "Blind-bake the crust for 20 minutes using pie weights or dried beans, then cool for 10 minutes.",
          },
        ],
      },
      {
        "@type": "HowToSection",
        name: "Prepare the Filling & Bake",
        itemListElement: [
          {
            "@type": "HowToStep",
            name: "Cook the bacon",
            text: "Cook the bacon cubes over medium heat until golden brown, then drain on paper towels.",
          },
          {
            "@type": "HowToStep",
            name: "Make the custard",
            text: "Whisk 6 eggs and heavy cream together until smooth. Season with salt and pepper.",
          },
          {
            "@type": "HowToStep",
            name: "Assemble and bake",
            text: "Spread bacon and grated Comté evenly on the prebaked crust. Pour the egg-cream mixture over. Bake at 350°F (180°C) for 45–50 minutes until golden and set.",
          },
        ],
      },
    ],
    nutrition: {
      "@type": "NutritionInformation",
      servingSize: "1 slice (155.93 grams)",
      calories: "647 calories",
      fatContent: "55.28 grams",
      saturatedFatContent: "30.90 grams",
      transFatContent: "0 grams",
      carbohydrateContent: "19.28 grams",
      fiberContent: "0.57 grams",
      sugarContent: "1.98 grams",
      proteinContent: "18.71 grams",
      sodiumContent: "564 mg",
    },
  },
});

export const ratatouilleSchema = buildRecipeGraph({
  slug: "lysielle-provencal-ratatouille",
  pageTitle: "Lysielle's Provençal Ratatouille | Bleu Provence",
  pageDescription:
    "A Celebration of Sun and Simplicity from our farm to your table.",
  breadcrumbTitle: "Lysielle's Provençal Ratatouille",
  images: [
    {
      suffix: "primaryimage",
      path: "/images/schema/ratatouille/ratatouille-16x9.jpg",
      width: 1774,
      height: 998,
      caption: "Lysielle's Provençal Ratatouille",
    },
    {
      suffix: "image1",
      path: "/images/schema/ratatouille/ratatouille-4x3.jpg",
      width: 1331,
      height: 998,
      caption: "Lysielle's Provençal Ratatouille",
    },
    {
      suffix: "image2",
      path: "/images/schema/ratatouille/ratatouille-1x1.jpg",
      width: 998,
      height: 998,
      caption: "Lysielle's Provençal Ratatouille",
    },
  ],
  recipe: {
    name: "Lysielle's Provençal Ratatouille",
    description:
      "Inspired by our farm to your table, Lysielle's Provençal Ratatouille is a celebration of sun and simplicity.",
    datePublished: "2026-03-08",
    prepTime: "PT15M",
    cookTime: "PT40M",
    totalTime: "PT55M",
    recipeYield: ["4 servings", "4-6 servings"],
    recipeCategory: "Side Dish",
    recipeCuisine: "French",
    suitableForDiet: [
      "https://schema.org/VeganDiet",
      "https://schema.org/VegetarianDiet",
      "https://schema.org/GlutenFreeDiet",
      "https://schema.org/DairyFreeDiet",
    ],
    keywords:
      "Provençal ratatouille, summer vegetable stew, eggplant zucchini tomatoes",
    recipeIngredient: [
      "4 ripe tomatoes",
      "2 zucchini",
      "1 eggplant",
      "1 red bell pepper",
      "1 green bell pepper",
      "2 small sweet peppers (piments doux)",
      "1 onion",
      "4 cloves of garlic",
      "2 sprigs of fresh thyme",
      "1 bay leaf",
      "Sea salt and freshly ground black pepper",
      "Olive oil (as needed)",
    ],
    recipeInstructions: [
      {
        "@type": "HowToStep",
        name: "Prepare the vegetables",
        text: "Blanch, peel, and chop the tomatoes. Finely chop the onion, and dice the zucchini, peppers, and eggplant into 1 cm cubes.",
      },
      {
        "@type": "HowToStep",
        name: "Cook onions and tomatoes",
        text: "Sauté the onion in olive oil until golden, then add the tomatoes and cook a few minutes. Transfer to a cocotte.",
      },
      {
        "@type": "HowToStep",
        name: "Cook remaining vegetables",
        text: "Separately sauté the peppers, then the zucchini, and then the eggplant. Add each to the cocotte.",
      },
      {
        "@type": "HowToStep",
        name: "Simmer together",
        text: "Season with salt, pepper, thyme, bay leaf, and crushed garlic. Simmer gently over low heat for 30 to 40 minutes.",
      },
    ],
    nutrition: {
      "@type": "NutritionInformation",
      servingSize: "1 serving (385 grams)",
      calories: "197 calories",
      fatContent: "11.06 grams",
      saturatedFatContent: "1.70 grams",
      transFatContent: "0 grams",
      carbohydrateContent: "23.53 grams",
      fiberContent: "7.65 grams",
      sugarContent: "14.46 grams",
      proteinContent: "4.82 grams",
      sodiumContent: "23 mg",
      cholesterolContent: "0 mg",
    },
  },
});

export const lavenderCremeBruleeSchema = buildRecipeGraph({
  slug: "lysielle-lavender-creme-brulee",
  pageTitle: "Lysielle's Lavender Crème Brûlée | Bleu Provence",
  pageDescription:
    "A timeless French dessert with the gentle fragrance of Provence.",
  breadcrumbTitle: "Lysielle's Lavender Crème Brûlée",
  images: [
    {
      suffix: "primaryimage",
      path: "/images/schema/lavender-creme-brulee/lavender-creme-brulee-16x9.jpg",
      width: 1999,
      height: 1124,
      caption: "Lysielle's Lavender Crème Brûlée",
    },
    {
      suffix: "image1",
      path: "/images/schema/lavender-creme-brulee/lavender-creme-brulee-4x3.jpg",
      width: 1777,
      height: 1333,
      caption: "Lysielle's Lavender Crème Brûlée",
    },
    {
      suffix: "image2",
      path: "/images/schema/lavender-creme-brulee/lavender-creme-brulee-1x1.jpg",
      width: 1332,
      height: 1333,
      caption: "Lysielle's Lavender Crème Brûlée",
    },
  ],
  recipe: {
    name: "Lysielle's Lavender Crème Brûlée",
    description:
      "A timeless French custard delicately infused with lavender, finished with a glass-like caramelized sugar crust and inspired by the quiet elegance of Provence.",
    datePublished: "2026-04-08",
    prepTime: "PT25M",
    cookTime: "PT45M",
    totalTime: "PT1H10M",
    recipeYield: "6 servings",
    recipeCategory: "Dessert",
    recipeCuisine: "French",
    suitableForDiet: [
      "https://schema.org/GlutenFreeDiet",
      "https://schema.org/VegetarianDiet",
    ],
    keywords:
      "lavender crème brûlée, Provençal custard, vanilla bean crème brûlée",
    recipeIngredient: [
      "2 cups heavy cream",
      "5 large egg yolks",
      "1/2 cup granulated sugar",
      "1 tablespoon culinary dried lavender",
      "1 vanilla bean, split and scraped, or 2 teaspoons pure vanilla extract",
      "1 pinch fine sea salt",
      "4 to 6 tablespoons superfine sugar",
      "Fresh berries (optional garnish)",
      "1 small lavender sprig (optional garnish)",
      "Delicate shortbread (optional, for serving)",
    ],
    recipeInstructions: [
      {
        "@type": "HowToStep",
        name: "Infuse the cream",
        text: "Preheat the oven to 300°F. In a saucepan, combine the heavy cream, vanilla, lavender, and sea salt. Warm gently over medium-low heat until hot but not boiling, then remove from the heat and let steep for 10 minutes.",
      },
      {
        "@type": "HowToStep",
        name: "Prepare the custard base",
        text: "In a mixing bowl, whisk the egg yolks and granulated sugar until smooth and pale. Slowly pour the warm infused cream into the yolk mixture, whisking constantly until silky.",
      },
      {
        "@type": "HowToStep",
        name: "Strain and fill",
        text: "Strain the custard through a fine sieve to remove the lavender buds and any solids. Divide evenly among six ramekins, then place the ramekins in a deep baking dish.",
      },
      {
        "@type": "HowToStep",
        name: "Bake gently",
        text: "Pour hot water into the baking dish until it reaches halfway up the sides of the ramekins. Bake for 35 to 45 minutes, until the edges are set but the centers still tremble slightly.",
      },
      {
        "@type": "HowToStep",
        name: "Chill completely",
        text: "Remove the ramekins from the water bath and let cool to room temperature. Refrigerate for at least 4 hours, or preferably overnight, until smooth and firmly set.",
      },
      {
        "@type": "HowToStep",
        name: "Caramelize before serving",
        text: "Just before serving, sprinkle a thin, even layer of superfine sugar over each custard. Caramelize with a kitchen torch until deeply golden and crisp, then let rest for 1 to 2 minutes before serving.",
      },
    ],
    nutrition: {
      "@type": "NutritionInformation",
      servingSize: "1 serving (123 grams)",
      calories: "432 calories",
      fatContent: "33.4 grams",
      saturatedFatContent: "19.7 grams",
      transFatContent: "1.0 grams",
      carbohydrateContent: "30.8 grams",
      fiberContent: "0 grams",
      sugarContent: "30.0 grams",
      proteinContent: "3.9 grams",
      sodiumContent: "37 mg",
      cholesterolContent: "263 mg",
    },
  },
});

export const chilledTomatoSoupSchema = buildRecipeGraph({
  slug: "chilled-tomato-soup",
  pageTitle:
    "Lysielle's Chilled Tomato Soup with Avocado Coulis | Bleu Provence",
  pageDescription:
    "A refreshing Provençal classic inspired by sun-ripened tomatoes and the elegance of simple ingredients.",
  breadcrumbTitle: "Lysielle's Chilled Tomato Soup with Avocado Coulis",
  images: [
    {
      suffix: "primaryimage",
      path: "/images/schema/chilled-tomato-soup/chilled-tomato-soup-16x9.jpg",
      width: 639,
      height: 359,
      caption: "Lysielle's Chilled Tomato Soup with Avocado Coulis",
    },
    {
      suffix: "image1",
      path: "/images/schema/chilled-tomato-soup/chilled-tomato-soup-4x3.jpg",
      width: 595,
      height: 446,
      caption: "Lysielle's Chilled Tomato Soup with Avocado Coulis",
    },
    {
      suffix: "image2",
      path: "/images/schema/chilled-tomato-soup/chilled-tomato-soup-1x1.jpg",
      width: 446,
      height: 446,
      caption: "Lysielle's Chilled Tomato Soup with Avocado Coulis",
    },
  ],
  recipe: {
    name: "Lysielle's Chilled Tomato Soup with Avocado Coulis",
    description:
      "A refreshing Provençal chilled soup of slow-roasted ripe plum tomatoes, red bell pepper, garlic, and Mediterranean herbs paired with a silky avocado coulis.",
    datePublished: "2026-06-08",
    prepTime: "PT20M",
    cookTime: "PT2H",
    totalTime: "PT2H20M",
    recipeYield: "4 servings",
    recipeCategory: "Appetizer",
    recipeCuisine: "French",
    suitableForDiet: [
      "https://schema.org/VeganDiet",
      "https://schema.org/VegetarianDiet",
      "https://schema.org/GlutenFreeDiet",
      "https://schema.org/DairyFreeDiet",
    ],
    keywords:
      "chilled tomato soup, avocado coulis, Provençal summer soup, roasted tomato soup",
    recipeIngredient: [
      "2 pounds ripe plum tomatoes",
      "1 red bell pepper, diced",
      "1 red onion, peeled and diced",
      "5 cloves garlic, peeled and thinly sliced",
      "1 sprig fresh thyme",
      "1 sprig fresh rosemary",
      "1 sprig fresh basil",
      "1 teaspoon sugar",
      "1 cup extra virgin olive oil",
      "Fine sea salt and freshly ground pepper to taste",
      "1 ripe avocado, peeled and pitted",
      "Juice of 1 lemon",
      "2 tablespoons water",
      "Small basil leaves (optional garnish)",
      "Finely diced heirloom tomatoes (optional garnish)",
    ],
    recipeInstructions: [
      {
        "@type": "HowToStep",
        name: "Roast the vegetables",
        text: "Preheat the oven to 350°F. Wash and roughly chop the tomatoes, leaving the skins on. Arrange the tomatoes, bell pepper, onion, three cloves of sliced garlic, and basil on a large baking tray. Sprinkle with sugar, salt, and pepper. Place the thyme and rosemary over the vegetables and generously drizzle with olive oil.",
      },
      {
        "@type": "HowToStep",
        name: "Slow cook until tender",
        text: "Cover the tray tightly with aluminum foil and bake for approximately 2 hours, until the vegetables become exceptionally soft and aromatic, releasing their natural juices.",
      },
      {
        "@type": "HowToStep",
        name: "Chill overnight",
        text: "Remove the tray from the oven and allow the vegetables to cool completely. Transfer everything to the refrigerator and chill overnight so the flavors deepen and harmonize.",
      },
      {
        "@type": "HowToStep",
        name: "Blend and strain",
        text: "Place the chilled vegetables into a blender and purée until smooth. Pass the mixture through a fine sieve or chinois for a silky texture. Taste and adjust seasoning if necessary, then refrigerate until thoroughly chilled.",
      },
      {
        "@type": "HowToStep",
        name: "Prepare the avocado coulis",
        text: "Combine the avocado, lemon juice, water, salt, and pepper in a blender and process until smooth, creamy, and velvety.",
      },
      {
        "@type": "HowToStep",
        name: "Assemble and serve",
        text: "Place a spoonful of avocado coulis at the bottom of each serving glass or shallow bowl. Pour the chilled tomato soup over it, finish with an additional touch of coulis on top, garnish as desired, and serve immediately while cold.",
      },
    ],
    nutrition: {
      "@type": "NutritionInformation",
      servingSize: "1 bowl (approx. 300 g)",
      calories: "245 calories",
      fatContent: "18 grams",
      carbohydrateContent: "18 grams",
      fiberContent: "6 grams",
      proteinContent: "4 grams",
    },
  },
});

export const gratinDauphinoisSchema = buildRecipeGraph({
  slug: "gratin-dauphinois",
  pageTitle: "Gratin Dauphinois: A Classic French Potato Gratin | Bleu Provence",
  pageDescription:
    "A timeless French potato gratin, delicately scented with garlic, cream, and nutmeg.",
  breadcrumbTitle: "Gratin Dauphinois: A Classic French Potato Gratin",
  images: [
    {
      suffix: "primaryimage",
      path: "/images/schema/gratin-dauphinois/gratin-dauphinois-16x9.jpg",
      width: 640,
      height: 360,
      caption: "Gratin Dauphinois at Bleu Provence",
    },
    {
      suffix: "image1",
      path: "/images/schema/gratin-dauphinois/gratin-dauphinois-4x3.jpg",
      width: 581,
      height: 436,
      caption: "Gratin Dauphinois at Bleu Provence",
    },
    {
      suffix: "image2",
      path: "/images/schema/gratin-dauphinois/gratin-dauphinois-1x1.jpg",
      width: 436,
      height: 436,
      caption: "Gratin Dauphinois at Bleu Provence",
    },
  ],
  recipe: {
    name: "Gratin Dauphinois: A Classic French Potato Gratin",
    description:
      "A classic French Gratin Dauphinois of thinly sliced Yukon Gold potatoes slowly baked with heavy cream, garlic, butter, and finely grated Gruyère cheese beneath a golden crust.",
    datePublished: "2026-08-07",
    prepTime: "PT15M",
    cookTime: "PT55M",
    totalTime: "PT1H10M",
    recipeYield: "6 servings",
    recipeCategory: "Side Dish",
    recipeCuisine: "French",
    suitableForDiet: [
      "https://schema.org/VegetarianDiet",
      "https://schema.org/GlutenFreeDiet",
    ],
    keywords:
      "Gratin Dauphinois, French potato gratin, scalloped potatoes, Gruyère potato gratin",
    recipeIngredient: [
      "3 pounds Yukon Gold potatoes",
      "1 cup heavy cream",
      "2 ounces Gruyère cheese, finely grated",
      "2 tablespoons unsalted butter, softened, plus a few small cold pieces for finishing",
      "1 garlic clove, peeled",
      "Fine sea salt, to taste",
      "Freshly ground black pepper, to taste",
    ],
    recipeInstructions: [
      {
        "@type": "HowToStep",
        name: "Prepare the dish",
        text: "Preheat the oven to 400°F. Rub the inside of a medium gratin dish with the peeled garlic clove, then generously butter the dish.",
      },
      {
        "@type": "HowToStep",
        name: "Slice the potatoes",
        text: "Peel the potatoes and slice them into thin, even rounds about 1/8-inch thick using a mandoline. Do not rinse after slicing so the natural starch thickens the cream.",
      },
      {
        "@type": "HowToStep",
        name: "Build the layers",
        text: "Arrange a first layer of overlapping potato slices in the dish, season lightly with salt and pepper, scatter with grated Gruyère, and drizzle with cream. Repeat until all ingredients are used, finishing with an even layer of potatoes topped with the remaining Gruyère.",
      },
      {
        "@type": "HowToStep",
        name: "Finish with butter",
        text: "Dot the surface with small pieces of cold butter and press the potatoes down lightly so the cream settles evenly between the layers.",
      },
      {
        "@type": "HowToStep",
        name: "Bake until golden",
        text: "Bake for 50 minutes until the potatoes are tender and the cream thickens. Raise the oven temperature to 465°F and bake for an additional 5 minutes until deeply golden and crisp at the edges.",
      },
      {
        "@type": "HowToStep",
        name: "Serve without delay",
        text: "Let the gratin rest for a few minutes before bringing it to the table, and serve while warm and bubbling.",
      },
    ],
    nutrition: {
      "@type": "NutritionInformation",
      servingSize: "1 serving (1/6 of dish)",
      calories: "365 calories",
      fatContent: "22 grams",
      carbohydrateContent: "36 grams",
      fiberContent: "3 grams",
      proteinContent: "6 grams",
    },
  },
});

export const boeufBourguignonSchema = buildRecipeGraph({
  slug: "boeuf-bourguignon",
  pageTitle:
    "Boeuf Bourguignon: A Classic French Red Wine Stew | Bleu Provence",
  pageDescription:
    "Tender beef slowly braised in Burgundy wine with heirloom vegetables, aromatic herbs, and patience.",
  breadcrumbTitle: "Boeuf Bourguignon: A Classic French Red Wine Stew",
  images: [
    {
      suffix: "primaryimage",
      path: "/images/schema/boeuf-bourguignon/boeuf-bourguignon-16x9.jpg",
      width: 640,
      height: 360,
      caption: "Boeuf Bourguignon at Bleu Provence",
    },
    {
      suffix: "image1",
      path: "/images/schema/boeuf-bourguignon/boeuf-bourguignon-4x3.jpg",
      width: 569,
      height: 427,
      caption: "Boeuf Bourguignon at Bleu Provence",
    },
    {
      suffix: "image2",
      path: "/images/schema/boeuf-bourguignon/boeuf-bourguignon-1x1.jpg",
      width: 427,
      height: 427,
      caption: "Boeuf Bourguignon at Bleu Provence",
    },
  ],
  recipe: {
    name: "Boeuf Bourguignon: A Classic French Red Wine Stew",
    description:
      "A classic French Boeuf Bourguignon of tender beef chuck slowly braised in red Burgundy wine with smoked lardons, carrots, pearl onions, mushrooms, garlic, and a fresh bouquet garni.",
    datePublished: "2026-12-23",
    prepTime: "PT30M",
    cookTime: "PT3H",
    totalTime: "PT3H30M",
    recipeYield: "6 servings",
    recipeCategory: "Main Course",
    recipeCuisine: "French",
    keywords:
      "Boeuf Bourguignon, Beef Bourguignon, French beef stew, red wine braised beef, Burgundy wine stew",
    recipeIngredient: [
      "3 pounds beef chuck roast, trimmed and cut into generous 2-inch cubes",
      "6 ounces thick-cut smoked bacon (lardons), diced",
      "1 bottle (750 ml) dry red Burgundy wine (Pinot Noir)",
      "2 cups rich beef stock",
      "2 tablespoons all-purpose flour",
      "1 tablespoon tomato paste",
      "3 tablespoons extra-virgin olive oil, divided",
      "3 tablespoons unsalted butter, divided",
      "2 large carrots, peeled and cut into thick rounds",
      "1 large yellow onion, thinly sliced",
      "4 cloves garlic, peeled and crushed",
      "1 bouquet garni (fresh thyme sprigs, 2 bay leaves, and parsley stems)",
      "12 ounces fresh pearl onions, peeled",
      "12 ounces cremini or button mushrooms, quartered",
      "1 sprig fresh thyme",
      "Small handful fresh flat-leaf parsley, finely chopped",
      "Fine sea salt and freshly ground black pepper, to taste",
    ],
    recipeInstructions: [
      {
        "@type": "HowToStep",
        name: "Crisp the lardons",
        text: "Preheat the oven to 325°F. In a heavy cast-iron cocotte, warm 1 tablespoon of olive oil over medium heat and sauté the diced bacon until lightly browned and crisp, about 5 minutes. Transfer to a plate with a slotted spoon.",
      },
      {
        "@type": "HowToStep",
        name: "Sear the beef with patience",
        text: "Pat the beef cubes thoroughly dry and season generously with sea salt and black pepper. Working in batches, sear the beef in the hot fat with the remaining olive oil and 1 tablespoon of butter until deeply browned on all sides. Set aside with the bacon.",
      },
      {
        "@type": "HowToStep",
        name: "Build the aromatic base",
        text: "In the same pot, soften the sliced onion and carrots until golden at the edges, about 7 minutes. Stir in the crushed garlic and tomato paste for 1 minute. Return the beef and lardons, sprinkle with flour, toss to coat, and place uncovered in the oven for 5 minutes to lightly toast the flour.",
      },
      {
        "@type": "HowToStep",
        name: "Braise slowly in Burgundy",
        text: "Return the cocotte to the stovetop and pour in the bottle of red wine and the beef stock, scraping up the savory bits from the bottom. Add the bouquet garni, bring to a gentle simmer, cover tightly, and braise in the oven for 2 1/2 to 3 hours until the beef is fork-tender.",
      },
      {
        "@type": "HowToStep",
        name: "Prepare the garnish",
        text: "Warm 1 tablespoon of butter and olive oil in a skillet over medium heat. Sauté the pearl onions until tender and glossy, about 10 minutes, then set aside. Melt the remaining butter with a sprig of thyme and sauté the mushrooms until golden brown.",
      },
      {
        "@type": "HowToStep",
        name: "Rest, finish, and serve",
        text: "Remove the bouquet garni and fold in the pearl onions and mushrooms. Adjust seasoning with salt and pepper, simmer gently uncovered if needed until glossy, scatter with fresh flat-leaf parsley, and serve hot.",
      },
    ],
    nutrition: {
      "@type": "NutritionInformation",
      servingSize: "1 serving (1/6 of pot)",
      calories: "580 calories",
      fatContent: "28 grams",
      carbohydrateContent: "18 grams",
      fiberContent: "3 grams",
      proteinContent: "48 grams",
    },
  },
});

export const coqAuVinSchema = buildRecipeGraph({
  slug: "coq-au-vin",
  pageTitle:
    "Coq au Vin de la Maison: A Timeless French Bistro Classic | Bleu Provence",
  pageDescription:
    "Traditional French chicken braised in dry red wine with smoky lardons, pearl onions, mushrooms, and fresh garden herbs.",
  breadcrumbTitle: "Coq au Vin de la Maison: A Timeless French Bistro Classic",
  images: [
    {
      suffix: "primaryimage",
      path: "/images/schema/coq-au-vin/coq-au-vin-16x9.jpg",
      width: 640,
      height: 360,
      caption: "Coq au Vin de la Maison at Bleu Provence",
    },
    {
      suffix: "image1",
      path: "/images/schema/coq-au-vin/coq-au-vin-4x3.jpg",
      width: 569,
      height: 427,
      caption: "Coq au Vin de la Maison at Bleu Provence",
    },
    {
      suffix: "image2",
      path: "/images/schema/coq-au-vin/coq-au-vin-1x1.jpg",
      width: 427,
      height: 427,
      caption: "Coq au Vin de la Maison at Bleu Provence",
    },
  ],
  recipe: {
    name: "Coq au Vin de la Maison: A Timeless French Bistro Classic",
    description:
      "Classic French Coq au Vin with bone-in chicken slowly braised in dry red Burgundy or Cru Beaujolais wine, smoky lardons, carrots, pearl onions, mushrooms, and a fresh bouquet garni.",
    datePublished: "2026-12-24",
    prepTime: "PT35M",
    cookTime: "PT1H45M",
    totalTime: "PT2H20M",
    recipeYield: "4 to 6 servings",
    recipeCategory: "Main Course",
    recipeCuisine: "French",
    keywords:
      "Coq au Vin, French chicken stew, red wine braised chicken, Burgundy recipe, Bleu Provence recipe",
    recipeIngredient: [
      "3 1/2 to 4 lbs bone-in, skin-on chicken thighs and drumsticks (or one whole chicken, cut into 8 pieces), patted dry",
      "Fine sea salt and freshly cracked black pepper",
      "6 oz thick-cut bacon or lardons, diced",
      "2 tbsp extra-virgin olive oil (plus a knob of unsalted butter, if needed)",
      "1 large yellow onion, finely diced",
      "2 large carrots, peeled and cut into rustic rounds",
      "3 cloves garlic, lightly crushed and minced",
      "2 tbsp tomato paste",
      "3 tbsp all-purpose flour (optional, for a traditional velvety finish)",
      "1 bottle (750 ml) dry, full-bodied red wine (Burgundy Pinot Noir or Cru Beaujolais such as Morgon)",
      "2 cups homemade or low-sodium chicken stock",
      "1 bouquet garni (4 sprigs fresh thyme, 2 bay leaves, and 4 stems flat-leaf parsley)",
      "12 oz cremini or button mushrooms, cleaned and halved (or quartered if large)",
      "10 oz pearl onions, peeled",
      "2 tbsp unsalted butter",
      "2 tbsp fresh flat-leaf parsley, finely chopped, for serving",
    ],
    recipeInstructions: [
      {
        "@type": "HowToStep",
        name: "Season & Sear the Chicken",
        text: "Preheat your oven to 325°F (165°C). Pat the chicken dry thoroughly and season generously with sea salt and freshly cracked black pepper.",
      },
      {
        "@type": "HowToStep",
        name: "Render the Lardons",
        text: "Set your Dutch oven over medium heat. Add the diced bacon and cook slowly until crisp and golden, about 8 minutes. Transfer to a plate with a slotted spoon, leaving the rendered fat in the pot.",
      },
      {
        "@type": "HowToStep",
        name: "Brown in Batches",
        text: "Increase the heat to medium-high. Working in batches so the pot is never crowded, sear the chicken skin-side down until deeply browned, about 5 minutes per side. Transfer alongside the bacon.",
      },
      {
        "@type": "HowToStep",
        name: "Build the Aromatic Base",
        text: "Lower the heat to medium and add the diced onion and carrots, stirring occasionally until softened and lightly caramelized, about 6 to 8 minutes. Add the garlic and tomato paste for 2 minutes. Sprinkle the flour evenly over the vegetables and stir well for 1 minute.",
      },
      {
        "@type": "HowToStep",
        name: "Deglaze with Wine",
        text: "Slowly pour in the red wine, scraping up every caramelized bit (sucs) from the bottom of the pot. Stir in the chicken stock and nestle in the bouquet garni. Bring to a gentle simmer.",
      },
      {
        "@type": "HowToStep",
        name: "Slow-Braise in the Oven",
        text: "Return the seared chicken and bacon with any accumulated juices to the Dutch oven. Cover tightly and braise in the oven undisturbed for 1 hour 15 minutes to 1 hour 30 minutes, until the chicken is effortlessly tender.",
      },
      {
        "@type": "HowToStep",
        name: "Glaze the Mushrooms & Pearl Onions",
        text: "While the chicken finishes braising, melt the butter in a wide skillet over medium heat. Add the pearl onions and mushrooms with a pinch of salt and sauté undisturbed until deeply golden and caramelized, about 8 to 10 minutes.",
      },
      {
        "@type": "HowToStep",
        name: "Finish & Serve",
        text: "Remove the Dutch oven from the oven and discard the bouquet garni. Fold in the sautéed mushrooms and pearl onions, simmering uncovered on the stovetop for 5 to 10 minutes until glossy. Taste, adjust seasoning, scatter with fresh flat-leaf parsley, and serve.",
      },
    ],
    nutrition: {
      "@type": "NutritionInformation",
      servingSize: "1 serving (1/6 of pot)",
      calories: "520 calories",
      fatContent: "26 grams",
      carbohydrateContent: "15 grams",
      fiberContent: "3 grams",
      proteinContent: "42 grams",
    },
  },
});

export const rougetTapenadeSauceViergeSchema = buildRecipeGraph({
  slug: "rouget-black-olive-tapenade-sauce-vierge",
  author: authors.jacquesCariot,
  pageTitle:
    "Rouget with Black Olive Tapenade, Crushed Potatoes & Sauce Vierge | Bleu Provence",
  pageDescription:
    "Delicate red mullet fillets baked with Provençal black olive tapenade, served over rustic olive-cream crushed potatoes and bright tomato sauce vierge.",
  breadcrumbTitle:
    "Rouget with Black Olive Tapenade, Crushed Potatoes & Sauce Vierge",
  images: [
    {
      suffix: "primaryimage",
      path: "/images/schema/rouget-black-olive-tapenade-sauce-vierge/rouget-black-olive-tapenade-sauce-vierge-16x9.jpg",
      width: 1200,
      height: 675,
      caption:
        "Rouget with Black Olive Tapenade, Crushed Potatoes & Sauce Vierge at Bleu Provence",
    },
    {
      suffix: "image1",
      path: "/images/schema/rouget-black-olive-tapenade-sauce-vierge/rouget-black-olive-tapenade-sauce-vierge-4x3.jpg",
      width: 1200,
      height: 900,
      caption:
        "Rouget with Black Olive Tapenade, Crushed Potatoes & Sauce Vierge at Bleu Provence",
    },
    {
      suffix: "image2",
      path: "/images/schema/rouget-black-olive-tapenade-sauce-vierge/rouget-black-olive-tapenade-sauce-vierge-1x1.jpg",
      width: 900,
      height: 900,
      caption:
        "Rouget with Black Olive Tapenade, Crushed Potatoes & Sauce Vierge at Bleu Provence",
    },
  ],
  recipe: {
    name: "Rouget with Black Olive Tapenade, Crushed Potatoes & Sauce Vierge",
    description:
      "Provençal rouget (red mullet) fillets baked with savory black olive tapenade, served over warm olive-cream crushed potatoes and topped with a bright tomato, basil, and white balsamic sauce vierge. Paired with Clos Ste.-Magdeleine Cassis Rosé 2017.",
    datePublished: "2026-12-26",
    prepTime: "PT20M",
    cookTime: "PT20M",
    totalTime: "PT40M",
    recipeYield: "4 servings",
    recipeCategory: "Main Course",
    recipeCuisine: "French",
    keywords:
      "rouget, red mullet, black olive tapenade, sauce vierge, crushed potatoes, Provençal fish recipe, Cassis rosé pairing, Bleu Provence recipe",
    recipeIngredient: [
      "Four 5- to 8-ounce rouget (red mullet) fillets, 1 1/4 to 2 pounds total",
      "10 ounces potatoes",
      "3 medium tomatoes",
      "3/4 cup pitted black olives (divided use)",
      "1/3 cup basil leaves",
      "1 medium yellow onion",
      "2 tablespoons white balsamic vinegar",
      "4 teaspoons extra-virgin olive oil, plus more",
      "Salt and pepper",
      "1/2 cup store-bought black olive tapenade",
      "Scant 1/2 cup heavy cream",
    ],
    recipeInstructions: [
      {
        "@type": "HowToStep",
        name: "Boil the Potatoes",
        text: "Peel and wash the potatoes, then place them in a saucepan. Cover with cold water, cover the pot and bring to a boil. When the water is boiling, add the coarse salt. Cook until just tender, about 15 minutes depending on the size of the potatoes. Set aside without draining.",
      },
      {
        "@type": "HowToStep",
        name: "Prepare the Sauce Vierge",
        text: "Preheat the oven to 450°F. Peel and quarter the tomatoes, and remove and discard the seeds. Cut into small dice and set aside. Thinly slice the black olives, then finely chop the basil and onion. In a medium bowl, combine the tomatoes, 1/2 cup of the olives, basil and onion. Add the vinegar and olive oil, stirring to combine. Season the sauce vierge with salt and pepper and set aside.",
      },
      {
        "@type": "HowToStep",
        name: "Bake the Rouget with Tapenade",
        text: "Spread the fillets with the olive tapenade and transfer to the oven. Bake until a cake tester inserted into the thickest part of a fillet is warm to the touch, about 4 minutes.",
      },
      {
        "@type": "HowToStep",
        name: "Crush the Potatoes with Cream & Olives",
        text: "While the fish is cooking, pour the heavy cream into a small saucepot and heat over medium-low heat until just heated through, taking care not to let it scald. Set aside. Drain the boiled potatoes and place in a large bowl. Add the hot cream. Crush the potatoes roughly with a whisk and add a drizzle of olive oil and the remaining 1/4 cup olives. Mix well and season to taste.",
      },
      {
        "@type": "HowToStep",
        name: "Plate & Serve",
        text: "On each of 4 dinner plates, spread a quarter of the potato mixture. Place a fillet on top and spoon some sauce vierge over. Serves 4.",
      },
    ],
    nutrition: {
      "@type": "NutritionInformation",
      servingSize: "1 plated fillet with potatoes & sauce vierge",
      calories: "540 calories",
      fatContent: "34 grams",
      carbohydrateContent: "28 grams",
      fiberContent: "4 grams",
      proteinContent: "31 grams",
    },
  },
});
