import { businessSchema } from "./business-schema";

export const chefArticleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#article",
  headline: "The Three Pillars of Our Cuisine: Our Base Broths",
  description: "Chef Gaspard Toulouppe shares the art of crafting essential broths—chicken, veal, fish/shellfish, and vegetable—at Bleu Provence. A meditation on time, tradition, and the invisible foundations of Provençal cuisine.",
  author: {
    "@type": "Person",
    name: "Chef Gaspard Toulouppe",
    affiliation: {
      "@type": "Restaurant",
      name: businessSchema.name,
      telephone: businessSchema.telephone,
      address: businessSchema.address,
      priceRange: businessSchema.priceRange,
      servesCuisine: businessSchema.servesCuisine,
      image: businessSchema.image,
    }
  },
  datePublished: "2026-03-08T12:00:00-05:00",
  dateModified: "2026-03-08T12:00:00-05:00",
  publisher: {
    "@type": "Organization",
    name: businessSchema.name,
    logo: {
      "@type": "ImageObject",
      url: businessSchema.image,
      width: 400,
      height: 200
    },
    telephone: businessSchema.telephone,
    address: businessSchema.address,
    priceRange: businessSchema.priceRange,
    servesCuisine: businessSchema.servesCuisine,
    image: businessSchema.image,
  },
  image: {
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/blog/chef_fish_portrait.jpg",
    width: 640,
    height: 441
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine"
  },
  articleBody: "It is eight in the morning. Naples is awakening, and in the kitchen of Bleu Provence...",
  about: {
    "@type": "Thing",
    name: "Culinary Broths",
    description: "Chicken, veal, fish/shellfish, and vegetable broths made daily from scratch."
  },
  keywords: [
    "French broth recipes",
    "Provençal cuisine foundations",
    "Chef Gaspard Toulouppe, Bleu Provence",
    "Naples FL French restaurant"]
};

export const sparklingWinesArticleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#article",
  headline: "Experience the Sensation of Unique Sparkling Wines",
  alternativeHeadline: "Clément Cariot on Champagne, Crémant, Cava & Beyond",
  description: "Team Bleu Provence spotlights a Naples Press article on sparkling wines, featuring insights from Clément Cariot on production methods, blind tastings, gastronomic pairings, and expert tips for authentic Champagne selection.",
  author: {
    "@type": "Organization",
    name: "Bleu Provence Team"
  },
  datePublished: "2025-12-31T12:00:00-05:00",
  dateModified: "2025-12-31T12:00:00-05:00",
  publisher: {
    "@type": "Organization",
    name: businessSchema.name,
    logo: {
      "@type": "ImageObject",
      url: businessSchema.image,
      width: 400,
      height: 200
    },
    telephone: businessSchema.telephone,
    address: businessSchema.address,
    priceRange: businessSchema.priceRange,
    servesCuisine: businessSchema.servesCuisine,
    image: businessSchema.image,
  },
  image: {
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/blog/champagne.jpg",
    width: 640,
    height: 431
  },
  citation: {
    "@type": "CreativeWork",
    name: "Naples Press Article on Sparkling Wines",
    url: "https://www.naplespress.com/unique-sparkling-wines"
  },
  contributor: {
    "@type": "Person",
    name: "Clément Cariot",
    jobTitle: "Co-Owner and Sommelier, Bleu Provence",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines"
  },
  about: {
    "@type": "Thing",
    name: "Sparkling Wines",
    description: "Champagne, Traditional Method, Charmat, Blanc de Blancs, Blanc de Noirs from Bleu Provence's 3,000+ selection."
  },
  keywords: [
    "sparkling wines",
    "Champagne",
    "Cava",
    "Crémant",
    "Bleu Provence wine pairings",
    "Clément Cariot",
    "Naples wine"
  ]
};

export const frenchTermsArticleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence#article",
  headline: "Discover the Poetry of the Menu: French Terms at Bleu Provence",
  alternativeHeadline: "À la Plancha, Béarnaise, Beurre Blanc, Confit, Tartare Explained",
  description: "Bleu Provence Team decodes five essential French culinary terms from our menu: à la plancha, sauce Béarnaise, beurre blanc, confit, and tartare—unveiling techniques, origins, and signature dishes like dry-aged Black Angus and house-made duck confit.",
  author: {
    "@type": "Organization",
    name: "Bleu Provence Team"
  },
  datePublished: "2025-11-29T12:00:00-05:00",
  dateModified: "2025-11-29T12:00:00-05:00",
  publisher: {
    "@type": "Organization",
    name: businessSchema.name,
    logo: {
      "@type": "ImageObject",
      url: businessSchema.image,
      width: 400,
      height: 200
    },
    telephone: businessSchema.telephone,
    address: businessSchema.address,
    priceRange: businessSchema.priceRange,
    servesCuisine: businessSchema.servesCuisine,
    image: businessSchema.image,
  },
  image: {
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/blog/french-culinary-terms-bleu-provence.jpg",
    width: 1200,
    height: 806
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence"
  },
  hasPart: [
    {
      "@type": "WebPageElement",
      name: "À la Plancha",
      description: "Steel plate searing for prawns, octopus, vegetables."
    },
    {
      "@type": "WebPageElement",
      name: "Sauce Béarnaise",
      description: "Emulsified mother sauce for dry-aged Black Angus or veal."
    },
    {
      "@type": "WebPageElement",
      name: "Beurre Blanc",
      description: "Loire Valley emulsion for Dover sole, turbot, langoustines."
    },
    {
      "@type": "WebPageElement",
      name: "Confit",
      description: "Slow-cooked duck with cèpes and red wine reduction."
    },
    {
      "@type": "WebPageElement",
      name: "Tartare",
      description: "Hand-chopped Charolais beef with mustard and egg yolk."
    }
  ],
  about: {
    "@type": "Thing",
    name: "French Gastronomy Vocabulary",
    description: "À la plancha, Béarnaise, Beurre Blanc, Confit, Tartare in Provençal cuisine."
  },
  keywords: [
    "French culinary terms",
    "Bleu Provence menu glossary",
    "haute cuisine techniques",
    "à la plancha",
    "béarnaise",
    "beurre blanc",
    "confit",
    "tartare",
    "Bleu Provence menu",
    "French terms",
    "Naples FL French restaurant"
  ]
};

export const mediterraneanDietSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#article",
  headline: "The Secrets of the Mediterranean Diet",
  alternativeHeadline: "Six Pillars of Bleu Provence's Provence Cuisine",
  description: "Bleu Provence Team unveils the six pillars of the Mediterranean diet—olive oil, fruits/vegetables, fish/shellfish, occasional meats, whole grains/legumes, herbs—embodied in dishes like bouillabaisse, Wagyu Bourguignon, and duck confit. UNESCO-recognized principles for longevity and pleasure.",
  author: {
    "@type": "Organization",
    name: "Bleu Provence Team"
  },
  datePublished: "2025-11-28",
  dateModified: "2025-11-28",
  publisher: {
    "@type": "Organization",
    name: businessSchema.name,
    logo: {
      "@type": "ImageObject",
      url: businessSchema.image,
      width: 400,
      height: 200
    },
    telephone: businessSchema.telephone,
    address: businessSchema.address,
    priceRange: businessSchema.priceRange,
    servesCuisine: businessSchema.servesCuisine,
    image: businessSchema.image,
  },
  image: {
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/blog/the-secrets-of-the-mediterranean-diet.jpg",
    width: 640,
    height: 416
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet"
  },
  hasPart: [
    {
      "@type": "WebPageElement",
      name: "Olive Oil",
      description: "Extra-virgin from Provence, rich in antioxidants."
    },
    {
      "@type": "WebPageElement",
      name: "Fruits & Vegetables",
      description: "400g+ daily from local Florida farms."
    },
    {
      "@type": "WebPageElement",
      name: "Fish & Shellfish",
      description: "Bouillabaisse, grilled sea bass 2-3x/week."
    },
    {
      "@type": "WebPageElement",
      name: "Meat & Poultry",
      description: "Wagyu Bourguignon, duck confit occasionally."
    },
    {
      "@type": "WebPageElement",
      name: "Whole Grains & Legumes",
      description: "Grain salads, lentils, artisanal breads."
    },
    {
      "@type": "WebPageElement",
      name: "Seasonings & Fresh Herbs",
      description: "Basil, thyme, rosemary – Provençal signature."
    }
  ],
  about: {
    "@type": "Thing",
    name: "Mediterranean Diet",
    description: "Olive oil, seafood, vegetables, UNESCO-recognized for longevity."
  },
  keywords: [
    "Mediterranean diet",
    "Provence cuisine",
    "health benefits",
    "olive oil",
    "bouillabaisse",
    "duck confit",
    "Bleu Provence",
    "Naples FL wellness dining",
    "UNESCO intangible heritage"
  ]
};

export const winePairingSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing#article",
  headline: "Food & Wine Pairing: The Art of Perfect Harmony at Bleu Provence",
  alternativeHeadline: "Clément & Kevin Cariot's 6 Rules for Acidity, Intensity, Flavors",
  description: "Sommelier Clément Cariot shares Bleu Provence's food-wine pairing principles: acidity balance, power matching, flavor threads, texture harmony, sweet-savory care, and Champagne versatility. Examples from ceviche-Sancerre to lamb-Bordeaux.",
  author: {
    "@type": "Person",
    name: "Sommelier Clément Cariot",
    jobTitle: "Advanced Sommelier",
    affiliation: {
      "@type": "Restaurant",
      name: businessSchema.name,
      telephone: businessSchema.telephone,
      address: businessSchema.address,
      priceRange: businessSchema.priceRange,
      servesCuisine: businessSchema.servesCuisine,
      image: businessSchema.image,
    }
  },
  datePublished: "2025-11-27",
  dateModified: "2026-03-16",
  publisher: {
    "@type": "Organization",
    name: businessSchema.name,
    logo: {
      "@type": "ImageObject",
      url: businessSchema.image,
      width: 400,
      height: 200
    },
    telephone: businessSchema.telephone,
    address: businessSchema.address,
    priceRange: businessSchema.priceRange,
    servesCuisine: businessSchema.servesCuisine,
    image: businessSchema.image,
  },
  image: {
    "@type": "ImageObject",
    url: "https://www.bleuprovencenaples.com/images/blog/food-wine-pairing.jpg",
    width: 799,
    height: 476
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing"
  },
  contributor: {
    "@type": "Person",
    name: "Kevin Cariot",
    jobTitle: "Co-Owner"
  },
  hasPart: [
    {
      "@type": "WebPageElement",
      name: "Acidity Balance",
      description: "Ceviche → Sancerre, Chablis, Vermentino."
    },
    {
      "@type": "WebPageElement",
      name: "Power & Weight Matching",
      description: "Roasted lamb → Bordeaux, Syrah."
    },
    {
      "@type": "WebPageElement",
      name: "Flavor Threads",
      description: "Butter → Meursault; Smoky → Côte-Rôtie."
    },
    {
      "@type": "WebPageElement",
      name: "Texture Harmony",
      description: "Scallops → White Burgundy."
    },
    {
      "@type": "WebPageElement",
      name: "Sweet & Savory",
      description: "Keep distinct to avoid metallic notes."
    },
    {
      "@type": "WebPageElement",
      name: "Champagne Universality",
      description: "Versatile for any dish."
    }
  ],
  about: {
    "@type": "Thing",
    name: "Food-Wine Pairing",
    description: "Acidity, intensity, flavors, textures at Bleu Provence's 3,000+ wine list."
  },
  keywords: [
    "food wine pairing",
    "sommelier tips",
    "acidity balance",
    "Champagne",
    "Sancerre",
    "Bordeaux",
    "Bleu Provence sommelier",
    "Naples FL wine dining"
  ]
};
