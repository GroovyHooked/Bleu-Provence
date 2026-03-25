import { restaurantSchema } from "./schema-constants";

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
      "@id": `https://www.bleuprovencenaples.com/images/schema/${slug}#primaryimage`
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

    // ── Restaurant ──────────────────────────────────────
    restaurantSchema,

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
      "@id": "https://www.bleuprovencenaples.com/images/schema/the-three-pillars-of-our-cuisine#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/three-pillars/chef_fish_portrait-16x9.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/three-pillars/chef_fish_portrait-16x9.jpg",
      width: 1600,
      height: 900,
      caption: "Chef Gaspard Toulouppe holding a fish"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/images/schema/the-three-pillars-of-our-cuisine#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/three-pillars/chef_fish_portrait-4x3.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/three-pillars/chef_fish_portrait-4x3.jpg",
      width: 1600,
      height: 1200,
      caption: "Chef Gaspard Toulouppe holding a fish"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/images/schema/the-three-pillars-of-our-cuisine#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/three-pillars/chef_fish_portrait-1x1.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/three-pillars/chef_fish_portrait-1x1.jpg",
      width: 1600,
      height: 1600,
      caption: "Chef Gaspard Toulouppe holding a fish"
    },

    // ── BlogPosting ─────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine#article",
      headline: "The Three Pillars of Our Cuisine: Our Base Broths",
      description:
        "Chef Gaspard Toulouppe shares the art of crafting essential broths — chicken, veal, fish/shellfish, and vegetable — a meditation on time, tradition, and the invisible foundations of Provençal cuisine.",
      url: "https://www.bleuprovencenaples.com/blog/the-three-pillars-of-our-cuisine",
      articleBody: "It is eight in the morning. Naples is awakening, and in the kitchen of Bleu Provence, only the soft glow of the burners keeps me company. A large pot trembles gently. The scent of carrot, celery, rosemary, and garlic merges with that of poultry. Nothing boils yet—everything holds its breath, suspended in the moment. This is my favorite hour, when the day has barely begun, and the kitchen begins to breathe.\n\nI am reminded of my mother in Marseille, skimming the foam from a clear stock with the same patient gesture her mother once had. The walls were steeped in the aromas of bay leaf and fish, and I learned, without realizing it, that cooking doesn’t begin with a knife or a recipe, but with listening—listening to time.\n\nWhy Everything Begins With Time\n\nIn this profession, people tend to speak of technique, plating, or aesthetics. Social media would have us believe that a dish’s beauty lies in its light or symmetry. But true beauty—the kind you taste rather than see—comes from slowness.\n\nA great broth allows neither haste nor distraction. It asks that you stay close, attentive to its quiet breath. For hours, you skim, adjust the flame, taste sparingly. Nothing appears spectacular, yet everything unfolds there—in that silent conversation between time and matter.\n\nToday, time has become the rarest ingredient. We compress it, simulate it, replace it. But in the kitchen, nothing deceives the palate—not impatience, not powders. Time alone gives that depth that cannot be bought: a texture to flavor, a memory to sauce. It is a humble form of luxury—the kind that is not shown, but felt.\n\nWhere Every Dish Begins\n\nEach morning, before the dining room stirs, we prepare our three essential broths. They are what sustain the house, like the stone foundations of an old Provençal farmhouse.\n\nChicken Broth: Whole chickens, raised without haste. Nothing is rushed—the flesh releases, the aromas align. I love the muffled murmur of the broth simmering on the flame, the invisible trail of aroma that warms the entire kitchen. This clear broth, both tender and profound, becomes the base for so many quiet marvels: a velouté to accompany a roasted breast, a pearly risotto, or a simple soup that comforts.\n\nVeal Broth: Here, the oven does the work. The bones roast slowly until they yield a natural gelatin, a richness almost tactile. This broth, dense and forthright, supports our meat dishes—a reduced jus that honors the grain of the meat, a liaison that embraces without overpowering. It is the cornerstone of French cuisine: less a recipe than an act of transmission.\n\nFish and Shellfish Broth: Every day, we use the bones and shells of freshly delivered fish—sometimes grouper, sometimes snapper, sometimes lobster. The iodine becomes a caress, never a sting. This broth, livelier and more translucent, lends our scallops or even a simple sea bass fillet that bright, essential note of the sea.\n\nVegetable Broth: Nothing is lost; everything transforms. Here, carrot tops and peelings, celery leaves, and onion trimmings come together to create a delicate, aromatic broth used in our mushroom velouté and throughout our vegetarian creations.\n\nWe never turn to concentrated stocks or powders—not out of pride, but out of respect: respect for the ingredient, for the guest, and for the memory carried within each dish. Making a broth is like writing a letter in reverse—you pour into it care, silence, and all the things you prefer not to say too quickly.\n\nFrom Pot to Plate: The Invisible Transformation\n\nThis invisible, patient work reveals itself on the plate without ever imposing. In the light sauce that accompanies a fillet of grouper—one that quietly extends the flavor of the fish instead of covering it. In the reduced jus served with our melting Boeuf Bourguignon. In a Velouté of Porcini and Chestnuts from our à la carte menu, enriched with a simple reduction of vegetable broth, where each spoonful seems to hold a whisper of the past.\n\nThe broths are the hidden roots of our dishes. When they are missing, the cuisine drifts; when they are right, it breathes.\n\nA Warm Closing and Gentle Invitation\n\nI often notice, from the open kitchen, a guest closing their eyes at the first bite. That silence means more to me than any compliment. I can read in it surprise, tenderness, perhaps the return of a forgotten Sunday or a childhood table.\n\nIt is for those moments that we take our time—the same time our parents did, and those before them, who believed that the truest generosity of a dish comes from what cannot be seen.\n\nIf you wish to rediscover that truth, the door of Bleu Provence stands open—quietly, like a family home.\n\nWith all my affection,\nChef Gaspard Toulouppe",
      inLanguage: "en-US",
      datePublished: "2026-03-08T00:00:00-05:00",
      dateModified: "2026-03-08T00:00:00-05:00",
      wordCount: 787,
      articleSection: "Cooking Techniques",

      author: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#gaspard-toulouppe",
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

      image:[ 
        {"@id": "https://www.bleuprovencenaples.com/images/schema/the-three-pillars-of-our-cuisine#primaryimage"},
        {"@id": "https://www.bleuprovencenaples.com/images/schema/the-three-pillars-of-our-cuisine#image1"},
        {"@id": "https://www.bleuprovencenaples.com/images/schema/the-three-pillars-of-our-cuisine#image2"}
      ],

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

    // ── Restaurant ──────────────────────────────────────
    restaurantSchema,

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
      "@id": "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines/champagne-16x9.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines/champagne-16x9.jpg",
      width: 1900,
      height: 1068,
      caption: "Champagne glass tray"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines/champagne-1x1.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines/champagne-1x1.jpg",
      width: 1280,
      height: 1280,
      caption: "Champagne glass tray"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines/champagne-4x3.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines/champagne-4x3.jpg",
      width: 1706,
      height: 1280,
      caption: "Champagne glass tray"
    },
      
    // ── BlogPosting ─────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines#article",
      headline: "Experience the Sensation of Unique Sparkling Wines",
      description:
        "Bleu Provence spotlights a Naples Press article on sparkling wines, featuring insights from sommelier Clément Cariot on production methods, blind tastings, gastronomic pairings, and expert tips for authentic Champagne selection.",
      url: "https://www.bleuprovencenaples.com/blog/unique-sparkling-wines",
      articleBody: "Experience the Sensation of Unique Sparkling Wines\n\nAs the holiday season approaches, Naples Press has published an article that is both enlightening and inspiring, dedicated to the world of sparkling wines—far beyond the confines of Champagne. Through a vivid narrative, the journalist recalls why bubbles hold such a special place during this festive time of year, then invites readers to discover remarkable, sometimes unexpected alternatives from cool-climate terroirs such as England or Tasmania.\n\nThe piece highlights what truly distinguishes great sparkling wines: origin, of course, but also the production methods that shape their character in the glass. Traditional Method, ancestral method, tank fermentation (Charmat)—the article makes these concepts accessible and explains the common N/V designation, “non-vintage,” found on blended cuvées. One comes to understand how each choice influences the finesse of the bubbles, the tension, texture, and aromatic depth.\n\nA Taste of Excellence with Clément Cariot\n\nA particularly appreciated moment is the contribution from Clément Cariot, second generation at the helm of Bleu Provence, who shared a memorable blind tasting experience and discussed his preferences—from Champagnes of crystalline purity to more vinous, structured signatures that pair naturally with food. His conviction aligns perfectly with the spirit of the house: Champagne is not merely a wine of celebration; it is also a wine of gastronomy, possessing a rare ability to harmonize with cuisine.\n\nExpert Guidance: Q&A with Clément\n\nThe article concludes with a valuable Q&A session with Clément, offering guidance for selecting (and appreciating) sparkling wines with greater precision. He reiterates what defines true Champagne: a strictly delimited origin, specific grape varieties, and secondary fermentation in bottle—and how to identify an authentic bottle. He also provides stylistic benchmarks according to personal taste: more “linear” cuvées without oak aging, Blanc de Blancs for freshness and elegance, or Blanc de Noirs for a broader, more generous expression.\n\nFor those seeking excellent bubbles beyond Champagne, he points toward outstanding value options (Crémant, Cava, or Cap Classique), before ending on an essential note: opening a bottle safely, aiming for a gentle, controlled “hiss” rather than a dramatic “pop.”",
      inLanguage: "en-US",
      datePublished: "2025-12-31T00:00:00-05:00",
      dateModified: "2025-12-31T00:00:00-05:00",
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

      image:[ 
        {"@id": "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines#primaryimage"},
        {"@id": "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines#image1"},
        {"@id": "https://www.bleuprovencenaples.com/images/schema/unique-sparkling-wines#image2"}
      ],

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

    // ── Restaurant ──────────────────────────────────────
    restaurantSchema,
    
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
      "@id": "https://www.bleuprovencenaples.com/images/schema/french-culinary-terms-bleu-provence#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/culinary-terms/bernaise-16x9.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/culinary-terms/bernaise-16x9.jpg",
      width: 1700,
      height: 953,
      caption: "Béarnaise sauce in a white bowl"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/images/schema/french-culinary-terms-bleu-provence#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/culinary-terms/bernaise-4x3.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/culinary-terms/bernaise-4x3.jpg",
      width: 1700,
      height: 1275,
      caption: "Béarnaise sauce in a white bowl"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/images/schema/french-culinary-terms-bleu-provence#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/culinary-terms/bernaise-1x1.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/culinary-terms/bernaise-1x1.jpg",
      width: 1700,
      height: 1700,
      caption: "Béarnaise sauce in a white bowl"
    },
      
    // ── BlogPosting ─────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence#article",
      headline: "Discover the Poetry of the Menu: French Terms at Bleu Provence",
      alternativeHeadline: "À la Plancha, Béarnaise, Beurre Blanc, Confit, Tartare Explained",
      description: "Bleu Provence Team decodes five essential French culinary terms from our menu: à la plancha, sauce Béarnaise, beurre blanc, confit, and tartare—unveiling techniques, origins, and signature dishes like dry-aged Black Angus and house-made duck confit.",
      articleBody: "At Bleu Provence in Naples, Florida, we celebrate the living heritage of great French cuisine every single day. Behind every dish lies a story, an ancestral technique, and a precise vocabulary that forms the very richness of our craft.\n\nTo help you fully savor your experience, we have selected five essential terms from French gastronomy—those you will frequently encounter on our menu—and we explain them with the respect they deserve.\n\n1. À la Plancha – “On the plate”\n\nFar from the high flames of an American grill, the plancha is a wide steel plate heated to a perfectly even temperature. It sears ingredients gently, preserves their natural juices, and delivers a delicate caramelization. At Bleu Provence, our Mediterranean red prawns, Galician octopus, or locally sourced market vegetables are often prepared \"à la plancha\": a cooking method that intensifies flavors while maintaining exceptional tenderness.\n\n2. Sauce Béarnaise – The soul of the perfect steak\n\nBorn in the Béarn region in the 19th century, this “mother sauce” of haute cuisine is the historic companion to entrecôte or tournedos Rossini. Clarified butter emulsified with egg yolks, white wine vinegar, gently cooked shallots, crushed peppercorns, fresh tarragon, and chervil—each component must be measured with a goldsmith’s precision to achieve that velvety texture and unmistakable fragrance. Our maître saucier prepares it to order, exactly as tradition demands, to accompany our dry-aged Black Angus beef or milk-fed veal tenderloin.\n\n3. Beurre Blanc – Nantais elegance personified\n\nOriginating along the banks of the Loire Valley, beurre blanc is a symphony of refined simplicity: finely diced shallots, white wine vinegar, and dry white wine reduced almost to a glaze, then progressively whisked with cold butter to create a pearlescent emulsion. One degree too high and the sauce splits; one degree too low and it becomes heavy. This is why we make it fresh for every order, draping our noble fish—Dover sole, wild turbot, or Breton langoustines—in airy creaminess balanced by a bright touch of acidity.\n\n4. Confit – Patience rewarded\n\nConfit is the art of slow, gentle cooking in fat at a very low temperature. Duck from the Southwest, garlic, heirloom tomatoes, or even Menton lemons: each ingredient emerges with incomparable tenderness and depth of flavor after many hours of cooking. Our house-made duck confit, served with sautéed cèpes and a red-wine reduction, remains one of the signature dishes that has brought our loyal guests back for more than two decades.\n\n5. Tartare – The purity of the knife\n\nNo machine, no heat—just the edge of a perfectly sharpened blade and absolute freshness. Our Charolais beef tartare is hand-chopped, lightly seasoned with old-style mustard, capers, cornichons, shallot, and raw egg yolk, then plated with quiet elegance. A preparation that demands the very finest meat and unwavering control of the cold chain—two standards we never compromise.\n\nWhy do these terms matter?\n\nMastering this vocabulary is the first step into the Bleu Provence universe. It means understanding that behind every word lies a gesture, a region of France, a story spanning centuries. The next time you peruse our menu, you will know exactly what “à la plancha”, “béarnaise”, or “confit” truly mean… and, more importantly, what they promise to your palate.\n\nReserve your table and allow us to tell you—plate by plate—the most beautiful dictionary of French gastronomy.\n\nBleu Provence – Naples, Florida",
      author: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      datePublished: "2025-11-29T00:00:00-05:00",
      dateModified: "2025-11-29T00:00:00-05:00",
      wordCount: 548,
      isPartOf: {
        "@type": "CollectionPage",
        "@id": "https://www.bleuprovencenaples.com/blog#webpage",
        name: "Blog & Events",
        url: "https://www.bleuprovencenaples.com/blog"
      },
      image: [
        { "@id": "https://www.bleuprovencenaples.com/images/schema/french-culinary-terms-bleu-provence#primaryimage" },
        { "@id": "https://www.bleuprovencenaples.com/images/schema/french-culinary-terms-bleu-provence#image1" },
        { "@id": "https://www.bleuprovencenaples.com/images/schema/french-culinary-terms-bleu-provence#image2" }
      ],
      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/french-culinary-terms-bleu-provence#webpage"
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
    
    // ── Restaurant ──────────────────────────────────────
    restaurantSchema,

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
      "@id": "https://www.bleuprovencenaples.com/images/schema/the-secrets-of-the-mediterranean-diet#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-16x9.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-16x9.jpg",
      width: 1918,
      height: 1078,
      caption: "Mediterranean vegetables on a table"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/images/schema/the-secrets-of-the-mediterranean-diet#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-4x3.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-4x3.jpg",
      width: 1659,
      height: 1244,
      caption: "Mediterranean vegetables on a table"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/images/schema/the-secrets-of-the-mediterranean-diet#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-1x1.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-1x1.jpg",
      width: 1244,
      height: 1244,
      caption: "Mediterranean vegetables on a table"
    },
      
    // ── BlogPosting ─────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet#article",
      headline: "The Secrets of the Mediterranean Diet",
      alternativeHeadline: "Six Pillars of Bleu Provence's Provençal Cuisine",
      description:
        "Bleu Provence unveils the six pillars of the Mediterranean diet — olive oil, fruits & vegetables, fish & shellfish, occasional meats, whole grains & legumes, and fresh herbs — embodied in dishes like bouillabaisse, Wagyu Bourguignon, and duck confit. UNESCO-recognized principles for longevity and pleasure.",
      articleBody: "At Bleu Provence in Naples, Florida, we do not follow the Mediterranean diet because it is fashionable—we live it. For more than twenty years, our Provence cuisine has embodied these timeless principles of harmony between gastronomic pleasure and lasting well-being, validated by science and recognized by UNESCO as Intangible Cultural Heritage of Humanity.\n\nExplore the six pillars that form the soul of this legendary way of eating… and that you will find, season after season, on every plate we serve.\n\nOlive Oil – The Benefactress\n\nAlmost every dish at Bleu Provence begins with a drizzle of extra-virgin olive oil, cold-pressed from the finest estates in Provence. Rich in monounsaturated fatty acids and antioxidant polyphenols, it reduces inflammation, protects the heart, and elevates flavors. Our advice: one tablespoon a day—raw or as a finishing touch—is the simplest way to embrace the Mediterranean spirit.\n\nFruits & Vegetables – The Indispensable\n\nSun-ripened heirloom tomatoes, melting eggplant, fire-roasted red peppers, zucchini blossoms… more than 400 grams daily is the longevity secret of Mediterranean populations. Ours arrive each morning from local markets or organic farms in Southwest Florida: never fewer than seven colors on your plate, delivering maximum vitamins, fiber, and antioxidants.\n\nFish & Shellfish – The Essential\n\nTwo to three times a week, the Mediterranean diet favors fish and seafood rich in omega-3s. At Bleu Provence, dishes such as bouillabaisse, grilled sea bass, or seasonal seafood preparations honor this rule with elegance, with firm flesh, minute-perfect cooking, and the unmistakable breath of the sea that transports you straight to the docks of Marseille.\n\nMeat & Poultry – The Occasional\n\nBeef, lamb, and duck are not forbidden, but reserved for moments of true indulgence. At Bleu Provence, they are prepared with reverence and artistry—whether in a tender Wagyu Bourguignon, a fragrant Lamb Parmentier, or a crisp Duck Confit with orange demi-glace. Rare pleasures that embody the generosity and refinement of French cuisine.\n\nWhole Grains & Legumes – The Unavoidable\n\nWhole grains, legumes, and artisanal breads form a discreet but essential foundation of this way of eating. At Bleu Provence, dishes such as grain-based salads, lentils, chickpeas, and rustic breads appear across the seasons, perfectly illustrating this alliance of tradition and lightness.\n\nSeasonings & Fresh Herbs – The Required\n\nBasil, thyme, rosemary, oregano, flat-leaf parsley, mint… used abundantly in our kitchen, they transform every dish into a Provençal symphony. Their secret ? Phenolic compounds that strengthen immunity while reducing the need for salt. At Bleu Provence, they are the aromatic and gustatory signature of our house.\n\nWhy This Diet Helps You Live Longer—and Better\n\nFrom Ancel Keys’ Seven Countries Study (1958) to the most recent findings from Harvard, the evidence is clear: Mediterranean populations enjoy:\n\n- A significantly lower cardiovascular risk\n- Longer healthy life expectancy on average\n- A reduced incidence of certain chronic diseases\n\nExperience Bleu Provence\n\nOn Bleu Provence’s seasonal menu, you will recognize these Mediterranean principles in dishes such as Provençal fish soup, bouillabaisse, sea bass and other daily catches, vibrant vegetable salads, slow-cooked Wagyu Bourguignon, and duck confit – all paired with a cellar of over 3,000 carefully selected wines.\n\nReserve your table and allow us to guide you through a menu that evolves with the seasons of Florida… and of Provence.\n\nBleu Provence – Naples, Florida",
      url: "https://www.bleuprovencenaples.com/blog/the-secrets-of-the-mediterranean-diet",
      inLanguage: "en-US",
      datePublished: "2025-11-28T00:00:00-05:00",
      dateModified: "2025-11-28T00:00:00-05:00",
      wordCount: 541,
      articleSection: "Nutrition & Wellness",

      author: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },

      image: [
        { "@id": "https://www.bleuprovencenaples.com/images/schema/the-secrets-of-the-mediterranean-diet#primaryimage" },
        { "@id": "https://www.bleuprovencenaples.com/images/schema/the-secrets-of-the-mediterranean-diet#image1" },
        { "@id": "https://www.bleuprovencenaples.com/images/schema/the-secrets-of-the-mediterranean-diet#image2" }
      ],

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

    // ── Restaurant ──────────────────────────────────────
    restaurantSchema,
    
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
      "@id": "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing/food-wine-pairing-16x9.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing/food-wine-pairing-16x9.jpg",
      width: 1899,
      height: 1068,
      caption: "Food and wine pairing"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing/food-wine-pairing-4x3.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing/food-wine-pairing-4x3.jpg",
      width: 1543,
      height: 1158,
      caption: "Food and wine pairing"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing/food-wine-pairing-1x1.jpg",
      contentUrl: "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing/food-wine-pairing-1x1.jpg",
      width: 995,
      height: 995,
      caption: "Food and wine pairing"
    },
      
    // ── BlogPosting ─────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/food-wine-pairing#article",
      headline: "Food & Wine Pairing: The Art of Perfect Harmony at Bleu Provence",
      alternativeHeadline: "Clément & Kevin Cariot's 6 Rules for Acidity, Intensity & Flavors",
      description:
        "Sommelier Clément Cariot shares Bleu Provence's food-wine pairing principles: acidity balance, power matching, flavor threads, texture harmony, sweet-savory care, and Champagne versatility. Examples range from ceviche with Sancerre to roasted lamb with Bordeaux.",
      articleBody: "At Bleu Provence, the dining experience goes far beyond the pleasure of a meal. It becomes a sensory journey where every dish finds its ideal partner in the glass. Leading the restaurant, Kevin Cariot and Clément Cariot, Advanced Sommelier, combine their talents and shared passion for wine. Together, they share the essential principles of refined, balanced, and accessible food-and-wine pairing—rooted in passion, precision, and hospitality.\n\nWhy Food & Wine Pairing Matters\n\nA great pairing elevates both the wine and the dish. Flavors align, textures resonate, and each bite becomes more expressive.\n\nHere are Clément and Kevin’s key guidelines.\n\n1. Acidity: The Foundation of Balance\n\nA wine should always offer equal or higher acidity than the dish to avoid tasting flat.\nExample:\nCeviche, tartare, citrus → Sancerre, Chablis, Vermentino, Brut Champagne\n\n2. Power & Weight: Matching Intensities\n\nFood and wine should share a similar level of intensity so neither dominates the other.\nExample:\nRoasted lamb → Left-bank Bordeaux, Northern Rhône Syrah\n\n3. Flavors: Finding a Common Thread\n\nA successful pairing often involves a shared aroma or flavor component.\n\nButter → Meursault / Roast Chicken\nSmoky notes → Côte-Rôtie / Duck Breast\nFloral → Gewurztraminer / Gentle Asian cuisine\n\n4. Textures: Complement or Contrast\n\nBoth approaches work—silky with silky, or crisp with rich—depending on the desired effect.\nExample:\nSeared scallops → Mineral-driven white Burgundy\n\n5. Sweet & Savory: Approach with Care\n\nMixing them too loosely can create metallic or sour notes. It’s best to keep them distinct.\n\n6. The Emergency Rule: Choose What You Love… or Choose Champagne\n\nIf the perfect pairing is out of reach, follow your preference. And when in doubt, Champagne. Its versatility is unmatched—from sweet to savory, light to rich, refined to rustic, caviar to fried chicken.\n\nDiscover the Bleu Provence Experience\n\nAs sommeliers, we work in close partnership with the kitchen to enhance each dish with a perfectly chosen wine. Whether you are celebrating a special occasion or simply enjoying a refined dinner, we are delighted to guide you to the perfect match.\n\nClement Cariot\nBleu Provence – Naples, Florida",
      url: "https://www.bleuprovencenaples.com/blog/food-wine-pairing",
      inLanguage: "en-US",
      datePublished: "2025-11-27T00:00:00-05:00",
      dateModified: "2025-11-27T00:00:00-05:00",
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

      image: [
        { "@id": "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing#primaryimage" },
        { "@id": "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing#image1" },
        { "@id": "https://www.bleuprovencenaples.com/images/schema/food-wine-pairing#image2" }
      ],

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
