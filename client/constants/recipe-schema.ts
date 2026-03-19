import { businessSchema } from "./business-schema";
import { tapenadeSchema, quicheSchema, ratatouilleSchema } from "./recipes-schema";

export const recipesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://www.bleuprovencenaples.com/recipes#itemList",
  name: "Recipes from Bleu Provence Naples",
  description: "Discover our exclusive recipes inspired by Provence and Naples.",
  url: "https://www.bleuprovencenaples.com/recipes",
  mainEntityOfPage: "https://www.bleuprovencenaples.com/recipes",
  numberOfItems: 3,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Recipe",
        "@id": "https://www.bleuprovencenaples.com/recipes/lysielle-provencal-ratatouille",
        name: "Lysielle's Provençal Ratatouille",
        url: "https://www.bleuprovencenaples.com/recipes/lysielle-provencal-ratatouille",
        description: ratatouilleSchema.description,
        author: businessSchema.founder[1],
        recipeCuisine: ratatouilleSchema.recipeCuisine,
        recipeIngredient: ratatouilleSchema.recipeIngredient,
        recipeInstructions: ratatouilleSchema.recipeInstructions,
        recipeCategory: ratatouilleSchema.recipeCategory,
        recipeYield: ratatouilleSchema.recipeYield,
        cookTime: ratatouilleSchema.cookTime,
        keywords: ratatouilleSchema.keywords,
        image: {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/blog/ratatouille.webp",
          width: 640,
          height: 336
        }
      }
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Recipe",
        "@id": "https://www.bleuprovencenaples.com/recipes/lysielle-classic-quiche-lorraine",
        name: "Lysielle's Classic Quiche Lorraine",
        url: "https://www.bleuprovencenaples.com/recipes/lysielle-classic-quiche-lorraine",
        description: quicheSchema.description,
        author: businessSchema.founder[1],
        recipeCuisine: quicheSchema.recipeCuisine,
        recipeIngredient: quicheSchema.recipeIngredient,
        recipeInstructions: quicheSchema.recipeInstructions,
        recipeCategory: quicheSchema.recipeCategory,
        recipeYield: quicheSchema.recipeYield,
        prepTime: quicheSchema.prepTime,
        cookTime: quicheSchema.cookTime,
        totalTime: quicheSchema.totalTime,
        keywords: quicheSchema.keywords,
        offers: quicheSchema.offers,
        image: {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/blog/quiche.webp",
          width: 1440,
          height: 960
        }
      }
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Recipe",
        "@id": "https://www.bleuprovencenaples.com/recipes/artisanal-black-olive-provencal-tapenade",
        name: "Artisanal Black Olive Provençal Tapenade",
        url: "https://www.bleuprovencenaples.com/recipes/artisanal-black-olive-provencal-tapenade",
        description: tapenadeSchema.description,
        author: businessSchema.founder[1],
        recipeCuisine: tapenadeSchema.recipeCuisine,
        recipeIngredient: tapenadeSchema.recipeIngredient,
        recipeInstructions: tapenadeSchema.recipeInstructions,
        recipeYield: tapenadeSchema.recipeYield, 
        recipeCategory: tapenadeSchema.recipeCategory,
        keywords: tapenadeSchema.keywords,
        offers: tapenadeSchema.offers,
        image: {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/blog/artisanal-black-olive-provencal-tapenade.webp",
          width: 1000,
          height: 750
        }
      }
    }
  ]
};
