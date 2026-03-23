export const breadcrumbSchema = (slug: string, title: string) => {
  return {
    "@type": "BreadcrumbList",
      "@id": `https://www.bleuprovencenaples.com/blog/${slug}#breadcrumb`,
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
          name: "Blog & Events",
          item: "https://www.bleuprovencenaples.com/blog"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: title,
          item: `https://www.bleuprovencenaples.com/blog/${slug}`
        }
      ]
  }
}

export const webpageSchema = (path: string, name: string, description: string, slug: string, mainEntityHashtag: string) => {
  return {
    "@type": "WebPage",
    "@id": `https://www.bleuprovencenaples.com/${path}/${slug}#webpage`,
    url: `https://www.bleuprovencenaples.com/${path}/${slug}`,
    name,
    description,
    inLanguage: "en-US",
    isPartOf: {
      "@type": "WebSite",
      "@id": "https://www.bleuprovencenaples.com/#website"
    },
    breadcrumb: {
      "@id": `https://www.bleuprovencenaples.com/${path}/${slug}#breadcrumb`
    },
    primaryImageOfPage: {
      "@id": `https://www.bleuprovencenaples.com/${path}/${slug}#primaryimage`
    },
    mainEntity: {
      "@id": `https://www.bleuprovencenaples.com/${path}/${slug}#${mainEntityHashtag}`
    }
  }
}
  

export const chefArticleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ── BreadcrumbList ──────────────────────────────────────
    breadcrumbSchema("the-three-pillars-of-our-cuisine", "The Three Pillars of Our Cuisine"),

    // ── WebPage ─────────────────────────────────────────────
    webpageSchema(
      "blog", 
      "The Three Pillars of Our Cuisine: Our Base Broths – Bleu Provence", 
      "Chef Gaspard Toulouppe shares the art of crafting essential broths — chicken, veal, fish/shellfish, and vegetable — the invisible foundations of Provençal cuisine at Bleu Provence.", 
      "the-three-pillars-of-our-cuisine",
      "article"
    ),

    // ── ImageObject ─────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/blog/chef_fish_portrait.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/blog/chef_fish_portrait.jpg",
      width: 640,
      height: 441,
      caption: "Chef Gaspard Toulouppe preparing a fish-based broth at Bleu Provence"
    },

    // ── Article ─────────────────────────────────────────────
    {
      "@type": "Article",
      "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#article",
      headline: "The Three Pillars of Our Cuisine: Our Base Broths",
      description:
        "Chef Gaspard Toulouppe shares the art of crafting essential broths — chicken, veal, fish/shellfish, and vegetable — a meditation on time, tradition, and the invisible foundations of Provençal cuisine.",
      url: "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine",
      inLanguage: "en-US",
      datePublished: "2026-03-08T00:00:00-05:00",
      dateModified: "2026-03-08T00:00:00-05:00",
      timezone: "America/New_York",
      wordCount: 787,
      articleSection: "Cooking Techniques",

      author: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#chef-gaspard",
        name: "Gaspard Toulouppe",
        jobTitle: "Executive Chef",
        worksFor: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        sameAs: [
          "https://www.facebook.com/gaspard.toulouppe/",
          "https://www.instagram.com/chef_gaspard_13/"
        ]
      },

      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },

      image: {
        "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#primaryimage"
      },

      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#webpage"
      },

      isPartOf: {
        "@type": "CollectionPage",
        "@id": "https://www.bleuprovencenaples.com/blog#webpage",
        name: "Blog & Events",
        url: "https://www.bleuprovencenaples.com/blog"
      },

      about: [
        { "@type": "Thing", name: "French Cuisine" },
        { "@type": "Thing", name: "Broths & Stocks" },
        { "@type": "Thing", name: "Provençal Cooking Techniques" }
      ],

      mentions: [
        { "@type": "Thing", name: "Chicken Broth" },
        { "@type": "Thing", name: "Veal Stock" },
        { "@type": "Thing", name: "Fish & Shellfish Fumet" },
        { "@type": "Thing", name: "Vegetable Broth" }
      ],

      keywords:
        "French broth recipes, Provençal cuisine foundations, base broths, chicken stock, veal stock, fish fumet, Chef Gaspard Toulouppe, Bleu Provence, Naples FL French restaurant"
    }
  ]
} 


export const sparklingWinesArticleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ── BreadcrumbList ──────────────────────────────────────
    breadcrumbSchema("unique-sparkling-wines", "Unique Sparkling Wines"),
    
    // ── WebPage ─────────────────────────────────────────────
    webpageSchema(
      "blog", 
      "Unique Sparkling Wines", 
      "Team Bleu Provence spotlights a Naples Press article on sparkling wines, featuring insights from Clément Cariot on production methods, blind tastings, gastronomic pairings, and expert tips for authentic Champagne selection.", 
      "unique-sparkling-wines",
      "article"
    ),
    
    // ── ImageObject ─────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/blog/champagne.jpg",
      width: 640,
      height: 431
    },
      
    // ── Article ─────────────────────────────────────────────
    {
      "@type": "Article",
      "@id": "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines#article",
      headline: "Experience the Sensation of Unique Sparkling Wines",
      description:
        "Bleu Provence spotlights a Naples Press article on sparkling wines, featuring insights from sommelier Clément Cariot on production methods, blind tastings, gastronomic pairings, and expert tips for authentic Champagne selection.",
      url: "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines",
      inLanguage: "en-US",
      datePublished: "2025-12-31",
      dateModified: "2025-12-31",
      wordCount: 343,
      articleSection: "Wine & Sommelier Insights",

      author: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },

      contributor: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#clement-cariot",
        name: "Clément Cariot",
        jobTitle: "Co-Owner & Sommelier",
        worksFor: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        sameAs: [
          "https://www.instagram.com/clemcc/",
          "https://www.facebook.com/clement.cariot",
          "https://www.linkedin.com/in/clement-cariot-14869a2/",
          "https://delectable.com/@clementcariot"
        ]
      },

      image: {
        "@id": "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines#primaryimage"
      },

      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines#webpage"
      },

      isPartOf: {
        "@type": "CollectionPage",
        "@id": "https://www.bleuprovencenaples.com/blog#webpage",
        name: "Blog & Events",
        url: "https://www.bleuprovencenaples.com/blog"
      },

      citation: {
        "@type": "NewsArticle",
        headline: "Experience the Sensation of Unique Sparkling Wines",
        publisher: {
          "@type": "NewsMediaOrganization",
          name: "Naples Press"
        },
        url: "https://www.naplespress.com/arts-living/food-flavor/experience-the-sensation-of-unique-sparkling-wines/article_b636deb0-4a56-4416-98c7-f4a383554106.html"
      },

      about: [
        { "@type": "Thing", name: "Sparkling Wines" },
        { "@type": "Thing", name: "Champagne" },
        { "@type": "Thing", name: "Traditional Method (Méthode Champenoise)" }
      ],

      mentions: [
        { "@type": "Thing", name: "Cava" },
        { "@type": "Thing", name: "Crémant" },
        { "@type": "Thing", name: "Prosecco" },
        { "@type": "Thing", name: "Blanc de Blancs" },
        { "@type": "Thing", name: "Blanc de Noirs" },
        { "@type": "Thing", name: "Charmat Method" }
      ],

      keywords:
        "sparkling wines, Champagne, Cava, Crémant, Prosecco, Blanc de Blancs, Blanc de Noirs, wine pairings, Clément Cariot, Bleu Provence, Naples FL wine"
    }
  ]
}

export const frenchTermsArticleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ── BreadcrumbList ──────────────────────────────────────
    breadcrumbSchema("french-culinary-terms-bleu-provence", "French Culinary Terms"),
    
    // ── WebPage ─────────────────────────────────────────────
    webpageSchema(
      "blog", 
      "Discover the Poetry of the Menu: French Terms at Bleu Provence", 
      "Bleu Provence decodes five essential French culinary terms — à la plancha, Béarnaise, beurre blanc, confit, and tartare — unveiling techniques, origins, and signature dishes.", 
      "french-culinary-terms-bleu-provence",
      "article"
    ),
    
    // ── ImageObject ─────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/blog/french-culinary-terms-bleu-provence.jpg",
      width: 1200,
      height: 806
    },
      
    // ── Article ─────────────────────────────────────────────
    {
      "@type": "Article",
      "@id": "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence#article",
      headline: "Discover the Poetry of the Menu: French Terms at Bleu Provence",
      alternativeHeadline: "À la Plancha, Béarnaise, Beurre Blanc, Confit, Tartare Explained",
      description: "Bleu Provence Team decodes five essential French culinary terms from our menu: à la plancha, sauce Béarnaise, beurre blanc, confit, and tartare—unveiling techniques, origins, and signature dishes like dry-aged Black Angus and house-made duck confit.",
      author: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      datePublished: "2025-11-29",
      dateModified: "2025-11-29",
      wordCount: 548,
      isPartOf: {
        "@type": "CollectionPage",
        "@id": "https://www.bleuprovencenaples.com/blog#webpage",
        name: "Blog & Events",
        url: "https://www.bleuprovencenaples.com/blog"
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
      inLanguage: "en-US",
      articleSection: "French Culinary Terms",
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
      keywords: 
        "French culinary terms,Bleu Provence menu glossary, haute cuisine techniques, à la plancha, béarnaise, beurre blanc, confit, tartare, Bleu Provence menu, French terms, Naples FL French restaurant"
    }
  ]
};

export const mediterraneanDietSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ── BreadcrumbList ──────────────────────────────────────
    breadcrumbSchema("the-secrets-of-the-mediterranean-diet", "The Secrets of the Mediterranean Diet"),
    
    // ── WebPage ─────────────────────────────────────────────
    webpageSchema(
      "blog", 
      "The Secrets of the Mediterranean Diet", 
      "Bleu Provence unveils the six pillars of the Mediterranean diet — olive oil, fruits & vegetables, fish & shellfish, meats, whole grains, and herbs — embodied in signature Provençal dishes.", 
      "the-secrets-of-the-mediterranean-diet",
      "article"
    ),
    
    // ── ImageObject ─────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/blog/the-secrets-of-the-mediterranean-diet.jpg",
      width: 640,
      height: 416
    },
      
    // ── Article ─────────────────────────────────────────────
    {
      "@type": "Article",
      "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#article",
      headline: "The Secrets of the Mediterranean Diet",
      alternativeHeadline: "Six Pillars of Bleu Provence's Provençal Cuisine",
      description:
        "Bleu Provence unveils the six pillars of the Mediterranean diet — olive oil, fruits & vegetables, fish & shellfish, occasional meats, whole grains & legumes, and fresh herbs — embodied in dishes like bouillabaisse, Wagyu Bourguignon, and duck confit. UNESCO-recognized principles for longevity and pleasure.",
      url: "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet",
      inLanguage: "en-US",
      datePublished: "2025-11-28",
      dateModified: "2025-11-28",
      wordCount: 541,
      articleSection: "Nutrition & Wellness",

      author: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },

      image: {
        "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#primaryimage"
      },

      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#webpage"
      },

      isPartOf: {
        "@type": "CollectionPage",
        "@id": "https://www.bleuprovencenaples.com/blog#webpage",
        name: "Blog & Events – Bleu Provence",
        url: "https://www.bleuprovencenaples.com/blog"
      },

      hasPart: [
        {
          "@type": "DefinedTerm",
          name: "Olive Oil",
          description: "Extra-virgin from Provence, rich in polyphenols and antioxidants."
        },
        {
          "@type": "DefinedTerm",
          name: "Fruits & Vegetables",
          description: "Seasonal produce sourced from local Florida farms, served daily."
        },
        {
          "@type": "DefinedTerm",
          name: "Fish & Shellfish",
          description: "Bouillabaisse, grilled sea bass, and fresh catches featured 2–3 times per week."
        },
        {
          "@type": "DefinedTerm",
          name: "Meat & Poultry",
          description: "Wagyu Bourguignon and duck confit enjoyed occasionally as accent proteins."
        },
        {
          "@type": "DefinedTerm",
          name: "Whole Grains & Legumes",
          description: "Grain salads, lentils, and artisanal breads providing sustained energy."
        },
        {
          "@type": "DefinedTerm",
          name: "Seasonings & Fresh Herbs",
          description: "Basil, thyme, rosemary, and lavender — the aromatic signature of Provence."
        }
      ],

      about: [
        { "@type": "Thing", name: "Mediterranean Diet" },
        { "@type": "Thing", name: "Provençal Cuisine" },
        { "@type": "Thing", name: "Nutritional Wellness" }
      ],

      mentions: [
        { "@type": "Thing", name: "Bouillabaisse" },
        { "@type": "Thing", name: "Wagyu Bourguignon" },
        { "@type": "Thing", name: "Duck Confit" },
        { "@type": "Thing", name: "Extra-Virgin Olive Oil" },
        {
          "@type": "Thing",
          name: "UNESCO Intangible Cultural Heritage",
          sameAs: "https://ich.unesco.org/en/RL/mediterranean-diet-00884"
        }
      ],

      keywords:
        "Mediterranean diet, Provence cuisine, olive oil, bouillabaisse, duck confit, Wagyu Bourguignon, health benefits, UNESCO intangible heritage, Bleu Provence, Naples FL"
    }
  ]
};

export const winePairingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ── BreadcrumbList ──────────────────────────────────────
    breadcrumbSchema("food-wine-pairing", "Food & Wine Pairing"),
    
    // ── WebPage ─────────────────────────────────────────────
    webpageSchema(
      "blog", 
      "Food & Wine Pairing", 
      "Sommelier Clément Cariot shares Bleu Provence's six food-wine pairing principles — acidity balance, power matching, flavor threads, texture harmony, sweet-savory care, and Champagne versatility.", 
      "food-wine-pairing",
      "article"
    ),
    
    // ── ImageObject ─────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/blog/food-wine-pairing.jpg",
      width: 799,
      height: 476
    },
      
    // ── Article ─────────────────────────────────────────────
    {
      "@type": "Article",
      "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing#article",
      headline: "Food & Wine Pairing: The Art of Perfect Harmony at Bleu Provence",
      alternativeHeadline: "Clément & Kevin Cariot's 6 Rules for Acidity, Intensity & Flavors",
      description:
        "Sommelier Clément Cariot shares Bleu Provence's food-wine pairing principles: acidity balance, power matching, flavor threads, texture harmony, sweet-savory care, and Champagne versatility. Examples range from ceviche with Sancerre to roasted lamb with Bordeaux.",
      url: "https://www.bleuprovencenaples.com/blog/food-wine-pairing",
      inLanguage: "en-US",
      datePublished: "2025-11-27",
      dateModified: "2026-03-16",
      wordCount: 336,
      articleSection: "Wine & Sommelier Insights",

      author: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#clement-cariot",
        name: "Clément Cariot",
        jobTitle: "Co-Owner & Advanced Sommelier",
        worksFor: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        sameAs: [
          "https://www.instagram.com/clemcc/",
          "https://www.facebook.com/clement.cariot",
          "https://www.linkedin.com/in/clement-cariot-14869a2/",
          "https://delectable.com/@clementcariot"
        ]
      },

      contributor: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#kevin-cariot",
        name: "Kevin Cariot",
        jobTitle: "Co-Owner & General Manager",
        worksFor: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        sameAs: [
          "https://www.facebook.com/fr3nchk",
          "https://www.instagram.com/fr3nchk/",
        ]
      },

      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },

      image: {
        "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing#primaryimage"
      },

      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing#webpage"
      },

      isPartOf: {
        "@type": "CollectionPage",
        "@id": "https://www.bleuprovencenaples.com/blog#webpage",
        name: "Blog & Events – Bleu Provence",
        url: "https://www.bleuprovencenaples.com/blog"
      },

      hasPart: [
        {
          "@type": "DefinedTerm",
          name: "Acidity Balance",
          description: "Match acidic dishes like ceviche with crisp wines — Sancerre, Chablis, or Vermentino."
        },
        {
          "@type": "DefinedTerm",
          name: "Power & Weight Matching",
          description: "Pair full-bodied dishes like roasted lamb with structured wines — Bordeaux or Syrah."
        },
        {
          "@type": "DefinedTerm",
          name: "Flavor Threads",
          description: "Echo dominant flavors — butter-rich dishes with Meursault, smoky preparations with Côte-Rôtie."
        },
        {
          "@type": "DefinedTerm",
          name: "Texture Harmony",
          description: "Align textures — silky seared scallops with round White Burgundy."
        },
        {
          "@type": "DefinedTerm",
          name: "Sweet & Savory Care",
          description: "Keep sweet and savory distinct to avoid metallic or discordant notes."
        },
        {
          "@type": "DefinedTerm",
          name: "Champagne Universality",
          description: "Champagne's acidity, bubbles, and complexity make it versatile for virtually any dish."
        }
      ],

      about: [
        { "@type": "Thing", name: "Food & Wine Pairing" },
        { "@type": "Thing", name: "Sommelier Expertise" },
        { "@type": "Thing", name: "French Wine Regions" }
      ],

      mentions: [
        { "@type": "Thing", name: "Sancerre" },
        { "@type": "Thing", name: "Chablis" },
        { "@type": "Thing", name: "Vermentino" },
        { "@type": "Thing", name: "Bordeaux" },
        { "@type": "Thing", name: "Syrah" },
        { "@type": "Thing", name: "Meursault" },
        { "@type": "Thing", name: "Côte-Rôtie" },
        { "@type": "Thing", name: "White Burgundy" },
        { "@type": "Thing", name: "Champagne" }
      ],

      keywords:
        "food wine pairing, sommelier tips, acidity balance, Champagne, Sancerre, Bordeaux, Meursault, Côte-Rôtie, Bleu Provence, Naples FL wine dining"
    }
  ]
};
