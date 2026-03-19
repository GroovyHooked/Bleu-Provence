import { businessSchema } from "./business-schema";

export const tapenadeSchema = {
  "@context": "https://schema.org",
  "@type": "Recipe",
  name: "Artisanal Black Olive Provençal Tapenade",
  image: {
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/blog/artisanal-black-olive-provencal-tapenade.webp",
    width: 1000,
    height: 750
  },
  author: businessSchema.founder[1],
  keywords: "Provençal tapenade recipe, black olive tapenade, artisanal Niçoise olive tapenade, traditional French tapenade mortar, capers anchovies garlic tapenade, lemon basil olive spread, authentic Provençal apéritif, Bleu Provence tapenade Naples, olive tapenade with rosé pastis, homemade black olive paste, food processor tapenade variation, tapenade gougères deviled eggs, tapenade avocado toast pizza, Mediterranean olive dip recipe",
  datePublished: "2025-11-29",
  description: "The Authentic Tapenade Recipe from Bleu Provence. A centuries-old family recipe, straight from our Naples, Florida restaurant.",
  recipeYield: "4-6 servings",
  recipeCuisine: "French",
  recipeCategory: "Appetizer",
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
  ],
  offers: {
    "@type": "Offer",
    url: "https://www.bleuprovencefinewines.com/collections/food/products/olive-tapenade",
    itemOffered: {
      "@type": "Product",
      name: "Olive Tapenade - Bleu Provence",
      image: "https://www.bleuprovencefinewines.com/cdn/shop/files/olive-tapenade.jpg",
      description: "Artisanal black olive tapenade from Bleu Provence, available from our fine wines & gourmet shop online.",
      brand: {
        "@type": "Brand",
        name: "Bleu Provence Fine Wines"
      },
      offers: {
        "@type": "Offer",
        priceCurrency: "USD",
        price: "12.99",
        availability: "https://schema.org/InStock",
        url: "https://www.bleuprovencefinewines.com/collections/food/products/olive-tapenade"
      }
    }
  }
};

export const quicheSchema = {
  "@context": "https://schema.org",
  "@type": "Recipe",
  name: "Lysielle’s Classic Quiche Lorraine",
  image: {
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/blog/quiche.webp",
    width: 1440,
    height: 960
  },
  author: businessSchema.founder[1],
  keywords: "Quiche Lorraine recipe, classic French Quiche Lorraine, Lysielle Quiche Lorraine Bleu Provence, homemade pâte brisée quiche, bacon cream eggs quiche, Comte cheese quiche filling, traditional Lorraine quiche, buttery shortcrust quiche crust, savory custard quiche, French home cooking quiche, quiche with heavy cream bacon, prebake quiche crust recipe, quiche Lorraine serves 4, Champagne pairing quiche Lorraine, Bleu Provence Naples quiche",
  datePublished: "2026-02-10",
  description: "A timeless French delight, rich with family heritage. Lysielle’s classic Quiche Lorraine made with artisanal Comté and thick-cut bacon.",
  prepTime: "PT45M",
  cookTime: "PT50M",
  totalTime: "PT1H35M",
  recipeYield: "4-8 servings",
  recipeCategory: "Main Course",
  recipeCuisine: "French",
  recipeIngredient: [
    "1 ½ cups all-purpose flour",
    "⅔ cup unsalted butter, at room temperature",
    "1 egg",
    "Pinch of salt",
    "7 oz. thick-cut bacon, cut into small cubes",
    "6 large eggs",
    "2 cups heavy cream",
    "¼ lb. Comté or other Alpine cheese (freshly grated)",
    "Salt and pepper, to taste"
  ],
  recipeInstructions: [
    {
      "@type": "HowToStep",
      name: "Prepare the crust",
      text: "Combine flour and salt. Crumble butter into flour. Add egg and mix. Shape into a ball, wrap, and refrigerate for 30 minutes."
    },
    {
      "@type": "HowToStep",
      name: "Roll and line",
      text: "Roll dough to ⅛ inch thick. Line a buttered tart dish and refrigerate for 30 minutes. Preheat oven to 350°F."
    },
    {
      "@type": "HowToStep",
      name: "Prebake",
      text: "Bake the crust for 20 minutes, then cool for 10 minutes."
    },
    {
      "@type": "HowToStep",
      name: "Prepare the filling",
      text: "Cook the bacon over medium heat until golden, then drain. Whisk the eggs and cream together, season with salt and pepper."
    },
    {
      "@type": "HowToStep",
      name: "Assemble and bake",
      text: "Spread bacon and Comté on the crust. Pour the egg mixture. Bake for 45–50 minutes until golden."
    }
  ],
  offers: [
    {
      "@type": "Offer",
      url: "https://www.bleuprovencefinewines.com/collections/food/products/quiche-single-serving",
      itemOffered: {
        "@type": "Product",
        name: "Quiche Lorraine - Single Serving",
        description: "Individual serving of Bleu Provence's artisanal Quiche Lorraine.",
        image: "https://www.bleuprovencefinewines.com/cdn/shop/products/Quiche2_720x.jpg",
        brand: {
          "@type": "Brand",
          name: "Bleu Provence Fine Wines"
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: "19.99",
          availability: "https://schema.org/InStock",
          url: "https://www.bleuprovencefinewines.com/collections/food/products/quiche-single-serving"
        }
      }
    },
    {
      "@type": "Offer",
      url: "https://www.bleuprovencefinewines.com/collections/food/products/quiche-whole",
      itemOffered: {
        "@type": "Product",
        name: "Quiche Lorraine - Whole",
        description: "Whole Quiche Lorraine, perfect for 8-10 people, from Bleu Provence.",
        image: "https://www.bleuprovencefinewines.com/cdn/shop/products/Quiche2_720x.jpg",
        brand: {
          "@type": "Brand",
          name: "Bleu Provence Fine Wines"
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: "50.00",
          availability: "https://schema.org/InStock",
          url: "https://www.bleuprovencefinewines.com/collections/food/products/quiche-whole"
        }
      }
    }
  ]
};

export const ratatouilleSchema = {
  "@context": "https://schema.org",
  "@type": "Recipe",
  name: "Lysielle’s Provençal Ratatouille",
  image: {
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/blog/ratatouille.webp",
    width: 640,
    height: 336
  },
  author: businessSchema.founder[1],
  keywords: "Provençal ratatouille recipe, traditional French ratatouille, Lysielle ratatouille Bleu Provence, eggplant zucchini tomatoes peppers, ripe tomatoes farm fresh, olive oil thyme bay leaf garlic, slow cooked ratatouille vegetables separately, authentic Provençal technique, summer vegetable stew, Florida farm ratatouille Corkscrew Swamp, Bleu Provence Naples recipe, Mediterranean Provençal cuisine, easy homemade ratatouille serves 4, chilled ratatouille appetizer side dish, ratatouille with herbes de Provence",
  datePublished: "2026-03-08",
  description: "Inspired by our farm to your table, Lysielle's Provençal Ratatouille is a celebration of sun and simplicity.",
  cookTime: "PT40M",
  recipeYield: "4 servings",
  recipeCategory: "Side Dish",
  recipeCuisine: "French",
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
    "Olive oil (as needed)"
  ],
  recipeInstructions: [
    {
      "@type": "HowToStep",
      name: "Prepare the vegetables",
      text: "Blanch, peel, and chop the tomatoes. Finely chop the onion, and dice the zucchini, peppers, and eggplant into 1 cm cubes."
    },
    {
      "@type": "HowToStep",
      name: "Cook onions and tomatoes",
      text: "Sauté the onion in olive oil until golden, then add the tomatoes and cook a few minutes. Transfer to a cocotte."
    },
    {
      "@type": "HowToStep",
      name: "Cook remaining vegetables",
      text: "Separately sauté the peppers, then the zucchini, and then the eggplant. Add each to the cocotte."
    },
    {
      "@type": "HowToStep",
      name: "Simmer together",
      text: "Season with salt, pepper, thyme, bay leaf, and crushed garlic. Simmer gently over low heat for 30 to 40 minutes."
    }
  ]
};
