const authorSchema = {
  "@type": "Person",
  "@id": "https://www.bleuprovencenaples.com/#lysielle-cariot",
  name: "Lysielle Cariot",
  jobTitle: "Co-Founder",
  worksFor: {
    "@id": "https://www.bleuprovencenaples.com/#restaurant"
  }
};

export const restaurantSchema = {
  "@type": "Restaurant",
  "@id": "https://www.bleuprovencenaples.com/#restaurant",
  name: "Bleu Provence",
  url: "https://www.bleuprovencenaples.com",
  telephone: "+12392618239",
  servesCuisine: [
    "French",
    "Provençal",
    "Mediterranean",
    "French Bistro"
  ],
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1234 8th Street South",
    addressLocality: "Naples",
    addressRegion: "FL",
    postalCode: "34102",
    addressCountry: "US"
  },
  image: [
    { 
      "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9#hero-image-16x9",
      url: "https://www.bleuprovencenaples.com"
    },
    { 
      "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3#hero-image-4x3",
      url: "https://www.bleuprovencenaples.com"
    },
    { 
      "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1#hero-image-1x1",
      url: "https://www.bleuprovencenaples.com"
    }
  ]
};

const breadcrumbSchema = (slug: string, title: string) => {
  return {
    "@type": "BreadcrumbList",
    "@id": `https://www.bleuprovencenaples.com/recipes/${slug}#breadcrumb`,
    "itemListElement": [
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
        item: `https://www.bleuprovencenaples.com/recipes`
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `https://www.bleuprovencenaples.com/recipes/${slug}`
      }
    ]
  }
}

export const tapenadeSchema = {
  "@context": "https://schema.org",
  "@graph": [
  
    // ───────────────────────────────────────────
    // 1. Recipe
    // ───────────────────────────────────────────
    {
      "@type": "Recipe",
      "@id": "https://www.bleuprovencenaples.com/recipes/artisanal-black-olive-provencal-tapenade/#recipe",
      "mainEntityOfPage": "https://www.bleuprovencenaples.com/recipes/artisanal-black-olive-provencal-tapenade",
      name: "Artisanal Black Olive Provençal Tapenade",
      description: "The Authentic Tapenade Recipe from Bleu Provence. A centuries-old family recipe, straight from our Naples, Florida restaurant.",
      datePublished: "2025-11-29",
      inLanguage: "en-US",

      image: [
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/tapenade/tapenade-16x9.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/tapenade/tapenade-16x9.jpg",
          width: 1722,
          height: 969,
          caption: "Artisanal Black Olive Provençal Tapenade"
        }, 
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/tapenade/tapenade-4x3.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/tapenade/tapenade-4x3.jpg",
          width: 1722,
          height: 1292,
          caption: "Artisanal Black Olive Provençal Tapenade"
        }, 
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/tapenade/tapenade-1x1.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/tapenade/tapenade-1x1.jpg",
          width: 1292,
          height: 1292,
          caption: "Artisanal Black Olive Provençal Tapenade"
        }
      ],

      // ── Author by reference @id ──
      author: {
        "@id": "https://www.bleuprovencenaples.com/#lysielle-cariot"
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },

      // ── Temps & portions ──
      prepTime: "PT15M",
      cookTime: "PT0M",
      totalTime: "PT15M",
      recipeYield: "4-6 servings",

      // ── Classification ──
      recipeCategory: "Appetizer",
      recipeCuisine: "French",
      keywords: "Provençal tapenade recipe, black olive tapenade, artisanal Niçoise olive tapenade, traditional French tapenade mortar, capers anchovies garlic tapenade, lemon basil olive spread, authentic Provençal apéritif, Bleu Provence tapenade Naples, olive tapenade with rosé pastis, homemade black olive paste, food processor tapenade variation, tapenade gougères deviled eggs, tapenade avocado toast pizza, Mediterranean olive dip recipe",
      recipeIngredient: [
        "2 cups pitted salted black olives (preferably Niçoise or Moroccan oil-cured)",
        "3 generous tablespoons capers, rinsed",
        "2 large garlic cloves, peeled",
        "6 best-quality anchovy fillets in olive oil",
        "3–4 fresh basil leaves",
        "Juice of 1 lemon",
        "Extra-virgin olive oil"
      ],
      recipeInstructions: [
        {
          "@type": "HowToSection",
          name: "Traditional Mortar Method (Recommended)",
          itemListElement: [
            {
              "@type": "HowToStep",
              name: "Pound garlic and capers",
              text: "Begin in a large mortar with 1 tablespoon of the rinsed capers and the garlic. Pound to a paste."
            },
            {
              "@type": "HowToStep",
              name: "Add olives and anchovies",
              text: "Add a handful of olives and the anchovy fillets; continue pounding."
            },
            {
              "@type": "HowToStep",
              name: "Incorporate remaining ingredients",
              text: "Incorporate the remaining capers and olives in stages, working until you achieve a coarse yet spreadable texture."
            },
            {
              "@type": "HowToStep",
              name: "Add basil and lemon",
              text: "Tear in the basil leaves and stir in lemon juice to taste."
            },
            {
              "@type": "HowToStep",
              name: "Adjust with olive oil",
              text: "Adjust with a thread of your finest Provençal olive oil if needed."
            }
          ]
        },
        {
          "@type": "HowToSection",
          name: "Food Processor Method (Modern Alternative)",
          itemListElement: [
            {
              "@type": "HowToStep",
              name: "Combine main ingredients",
              text: "Combine the olives, capers, anchovies, and garlic in a food processor."
            },
            {
              "@type": "HowToStep",
              name: "Pulse to desired consistency",
              text: "Pulse until the mixture reaches your preferred texture—from coarse to smooth."
            },
            {
              "@type": "HowToStep",
              name: "Add fresh flavors",
              text: "Add the fresh basil leaves and lemon juice, pulsing briefly to combine."
            },
            {
              "@type": "HowToStep",
              name: "Finish with olive oil",
              text: "Drizzle in olive oil while pulsing until the tapenade emulsifies slightly and reaches the desired consistency."
            }
          ]
        }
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
        sodiumContent: "324 mg"
      }
    },

    // ───────────────────────────────────────────
    // 2. Product
    // ───────────────────────────────────────────
    {
      "@type": "Product",
      "@id": "https://www.bleuprovencefinewines.com/collections/food/products/olive-tapenade#product",
      name: "Olive Tapenade - Bleu Provence",
      description: "Artisanal black olive tapenade from Bleu Provence, available from our fine wines & gourmet shop online.",
      url: "https://www.bleuprovencefinewines.com/collections/food/products/olive-tapenade",
      image: "https://www.bleuprovencefinewines.com/cdn/shop/files/olive-tapenade.jpg",
      brand: {
        "@id": "https://www.bleuprovencefinewines.com/#winestore",
        "@type": "Organization",
        name: "Bleu Provence Fine Wines",
        url: "https://www.bleuprovencefinewines.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/BleuProvenceFineWinesLogo.jpg",
          width: "565",
          height: "291",
          caption: "Bleu Provence Fine Wines Logo"
        }
      },
      isRelatedTo: {
        "@id": "https://www.bleuprovencefinewines.com/recipes/artisanal-black-olive-provencal-tapenade/#recipe"
      },
      offers: {
        "@type": "Offer",
        url: "https://www.bleuprovencefinewines.com/collections/food/products/olive-tapenade",
        priceCurrency: "USD",
        price: 12.99,
        availability: "https://schema.org/InStock",
      },
      seller: {
        "@id": "https://www.bleuprovencefinewines.com/#winestore",
        "@type": "Organization",
        name: "Bleu Provence Fine Wines"
      }
    },
    authorSchema,
    restaurantSchema,
    breadcrumbSchema("artisanal-black-olive-provencal-tapenade", "Artisanal Black Olive Provençal Tapenade")
  ]
};

export const quicheSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ───────────────────────────────────────────
    // 1. Recipe
    // ───────────────────────────────────────────
    {
      "@type": "Recipe",
      "@id":
        "https://www.bleuprovencenaples.com/recipes/lysielle-classic-quiche-lorraine/#recipe",
      mainEntityOfPage:
        "https://www.bleuprovencenaples.com/recipes/lysielle-classic-quiche-lorraine",
      name: "Lysielle's Classic Quiche Lorraine",
      description:
        "A timeless French delight, rich with family heritage. Lysielle's classic Quiche Lorraine made with artisanal Comté and thick-cut bacon.",
      datePublished: "2025-02-10",
      inLanguage: "en-US",

      image: [
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/quiche/quiche-16x9.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/quiche/quiche-16x9.jpg",
          width: 1900,
          height: 1069,
          caption: "Lysielle's Classic Quiche Lorraine",
        },
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/quiche/quiche-4x3.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/quiche/quiche-4x3.jpg",
          width: 1689,
          height: 1267,
          caption: "Lysielle's Classic Quiche Lorraine",
        },
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/quiche/quiche-1x1.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/quiche/quiche-1x1.jpg",
          width: 1267,
          height: 1267,
          caption: "Lysielle's Classic Quiche Lorraine",
        },
      ],

      // ── Author by reference @id ──
      author: {
        "@id": "https://www.bleuprovencenaples.com/#lysielle-cariot",
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization",
      },

      // ── Temps & portions ──
      prepTime: "PT45M",
      cookTime: "PT50M",
      totalTime: "PT1H35M",
      recipeYield: "4-8 servings",

      // ── Classification ──
      recipeCategory: "Main Course",
      recipeCuisine: "French",
      keywords:
        "Quiche Lorraine, French quiche recipe, Comté cheese quiche, pâte brisée, Provençal home cooking",

      // ── Ingredients ──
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

      // ── Instructions ──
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

      // ── Nutrition Facts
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

    // ───────────────────────────────────────────
    // 2. Products
    // ───────────────────────────────────────────
    {
      "@type": "Product",
      "@id":
        "https://www.bleuprovencefinewines.com/collections/food/products/quiche-single-serving/#product",
      name: "Quiche Lorraine — Single Serving",
      description:
        "Individual serving of Bleu Provence's artisanal Quiche Lorraine.",
      url: "https://www.bleuprovencefinewines.com/collections/food/products/quiche-single-serving",
      image:
        "https://www.bleuprovencefinewines.com/cdn/shop/products/Quiche2_720x.jpg",
      brand: {
        "@id": "https://www.bleuprovencefinewines.com/#winestore",
        "@type": "Organization",
        name: "Bleu Provence Fine Wines",
        url: "https://www.bleuprovencefinewines.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/BleuProvenceFineWinesLogo.jpg",
          width: "565",
          height: "291",
          caption: "Bleu Provence Fine Wines Logo",
        },
      },
      isRelatedTo: {
        "@id":
          "https://www.bleuprovencenaples.com/recipes/lysielle-classic-quiche-lorraine/#recipe",
      },
      offers: {
        "@type": "Offer",
        url: "https://www.bleuprovencefinewines.com/collections/food/products/quiche-single-serving",
        priceCurrency: "USD",
        price: 19.99,
        availability: "https://schema.org/InStock",
        seller: {
          "@id": "https://www.bleuprovencefinewines.com/#winestore",
          "@type": "Organization",
          name: "Bleu Provence Fine Wines",
        },
      },
    },
    {
      "@type": "Product",
      "@id":
        "https://www.bleuprovencefinewines.com/collections/food/products/quiche-whole/#product",
      name: "Quiche Lorraine — Whole",
      description:
        "Whole Quiche Lorraine, perfect for 8–10 people, from Bleu Provence.",
      url: "https://www.bleuprovencefinewines.com/collections/food/products/quiche-whole",
      image:
        "https://www.bleuprovencefinewines.com/cdn/shop/products/Quiche2_720x.jpg",
      brand: {
        "@id": "https://www.bleuprovencefinewines.com/#winestore",
        "@type": "Organization",
        name: "Bleu Provence Fine Wines",
        url: "https://www.bleuprovencefinewines.com",
        logo: {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/BleuProvenceFineWinesLogo.jpg",
          width: "565",
          height: "291",
          caption: "Bleu Provence Fine Wines Logo",
        },
      },
      isRelatedTo: {
        "@id":
          "https://www.bleuprovencenaples.com/recipes/lysielle-classic-quiche-lorraine/#recipe",
      },
      offers: {
        "@type": "Offer",
        url: "https://www.bleuprovencefinewines.com/collections/food/products/quiche-whole",
        priceCurrency: "USD",
        price: 50.0,
        availability: "https://schema.org/InStock",
        seller: {
          "@id": "https://www.bleuprovencefinewines.com/#winestore",
          "@type": "Organization",
          name: "Bleu Provence Fine Wines",
        },
      },
    },
    authorSchema,
    restaurantSchema,
    breadcrumbSchema(
      "lysielle-classic-quiche-lorraine",
      "Lysielle’s Classic Quiche Lorraine",
    ),
  ],
};

export const ratatouilleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ───────────────────────────────────────────
    // 1. Recipe
    // ───────────────────────────────────────────
    {
      "@type": "Recipe",
      "@id":
        "https://www.bleuprovencenaples.com/recipes/lysielle-provencal-ratatouille/#recipe",
      mainEntityOfPage:
        "https://www.bleuprovencenaples.com/recipes/lysielle-provencal-ratatouille",
      name: "Lysielle’s Provençal Ratatouille",
      description:
        "Inspired by our farm to your table, Lysielle's Provençal Ratatouille is a celebration of sun and simplicity.",
      datePublished: "2026-03-08",
      inLanguage: "en-US",

      image:[ 
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/ratatouille/ratatouille-16x9.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/ratatouille/ratatouille-16x9.jpg",
          width: 1774,
          height: 998,
          caption: "Lysielle’s Provençal Ratatouille"
        }, 
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/ratatouille/ratatouille-4x3.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/ratatouille/ratatouille-4x3.jpg",
          width: 1331,
          height: 998,
          caption: "Lysielle’s Provençal Ratatouille"
        }, 
        {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/ratatouille/ratatouille-1x1.jpg",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/ratatouille/ratatouille-1x1.jpg",
          width: 998,
          height: 998,
          caption: "Lysielle’s Provençal Ratatouille"
        }
      ],

      // ── Author by reference @id ──
      author: {
        "@id": "https://www.bleuprovencenaples.com/#lysielle-cariot",
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization",
      },

      // ── Temps & portions ──
      prepTime: "PT15M",
      cookTime: "PT40M",
      totalTime: "PT55M",
      recipeYield: "4-6 servings",

      // ── Classification ──
      recipeCategory: "Side Dish",
      recipeCuisine: "French",
      keywords:
        "Provençal ratatouille recipe, traditional French ratatouille, Lysielle ratatouille Bleu Provence, eggplant zucchini tomatoes peppers, ripe tomatoes farm fresh, olive oil thyme bay leaf garlic, slow cooked ratatouille vegetables separately, authentic Provençal technique, summer vegetable stew, Florida farm ratatouille Corkscrew Swamp, Bleu Provence Naples recipe, Mediterranean Provençal cuisine, easy homemade ratatouille serves 4, chilled ratatouille appetizer side dish, ratatouille with herbes de Provence",

      // ── Ingredients ──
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

      // ── Instructions ──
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

      // ── Nutrition Facts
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
    authorSchema,
    restaurantSchema,
    breadcrumbSchema(
      "lysielle-provencal-ratatouille",
      "Lysielle’s Provençal Ratatouille",
    ),
  ],
};
