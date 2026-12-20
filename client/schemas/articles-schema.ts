import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  authors,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "./schema-constants";

export const breadcrumbSchema = (slug: string, title: string) =>
  createBreadcrumbSchema(`${SITE_URL}/blog/${slug}#breadcrumb`, [
    { name: "Home", item: `${SITE_URL}/` },
    { name: "News & Events", item: `${SITE_URL}/blog` },
    { name: title, item: `${SITE_URL}/blog/${slug}` },
  ]);

export const webpageSchema = (
  path: string,
  name: string,
  description: string,
  slug: string,
  mainEntityHashtag: string
) =>
  createWebPageSchema({
    url: `${SITE_URL}/${path}/${slug}`,
    name,
    description,
    mainEntityId: `${SITE_URL}/${path}/${slug}#${mainEntityHashtag}`,
    breadcrumbId: `${SITE_URL}/${path}/${slug}#breadcrumb`,
    primaryImageId: `${SITE_URL}/${path}/${slug}#primaryimage`,
  });

const createBlogImageTriplet = (
  slug: string,
  images: [
    { path: string; width: number; height: number; caption: string },
    { path: string; width: number; height: number; caption: string },
    { path: string; width: number; height: number; caption: string },
  ]
) => {
  const suffixes = ["primaryimage", "image1", "image2"] as const;
  return images.map((img, i) => ({
    "@type": "ImageObject",
    "@id": `${SITE_URL}/blog/${slug}#${suffixes[i]}`,
    url: `${SITE_URL}${img.path}`,
    contentUrl: `${SITE_URL}${img.path}`,
    width: img.width,
    height: img.height,
    caption: img.caption,
  }));
};

export const chefArticleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "the-three-pillars-of-our-cuisine",
      "The Three Pillars of Our Cuisine"
    ),
    webpageSchema(
      "blog",
      "The Three Pillars of Our Cuisine: Our Base Broths – Bleu Provence",
      "Chef Gaspard Toulouppe shares the art of crafting essential broths — chicken, veal, fish/shellfish, and vegetable — the invisible foundations of Provençal cuisine at Bleu Provence.",
      "the-three-pillars-of-our-cuisine",
      "article"
    ),
    ...createBlogImageTriplet("the-three-pillars-of-our-cuisine", [
      {
        path: "/images/schema/three-pillars/chef_fish_portrait-16x9.jpg",
        width: 1600,
        height: 900,
        caption: "Chef Gaspard Toulouppe holding a fish",
      },
      {
        path: "/images/schema/three-pillars/chef_fish_portrait-4x3.jpg",
        width: 1600,
        height: 1200,
        caption: "Chef Gaspard Toulouppe holding a fish",
      },
      {
        path: "/images/schema/three-pillars/chef_fish_portrait-1x1.jpg",
        width: 1600,
        height: 1600,
        caption: "Chef Gaspard Toulouppe holding a fish",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/the-three-pillars-of-our-cuisine#article`,
      headline: "The Three Pillars of Our Cuisine: Our Base Broths",
      description:
        "Chef Gaspard Toulouppe shares the art of crafting essential broths — chicken, veal, fish/shellfish, and vegetable — a meditation on time, tradition, and the invisible foundations of Provençal cuisine.",
      url: `${SITE_URL}/blog/the-three-pillars-of-our-cuisine`,
      inLanguage: "en-US",
      datePublished: "2026-03-08T00:00:00-05:00",
      dateModified: "2026-03-08T00:00:00-05:00",
      wordCount: 787,
      articleSection: "Cooking Techniques",
      author: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      image: [
        { "@id": `${SITE_URL}/blog/the-three-pillars-of-our-cuisine#primaryimage` },
        { "@id": `${SITE_URL}/blog/the-three-pillars-of-our-cuisine#image1` },
        { "@id": `${SITE_URL}/blog/the-three-pillars-of-our-cuisine#image2` },
      ],
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/the-three-pillars-of-our-cuisine#webpage`,
      },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      about: [
        {
          "@type": "Thing",
          name: "French cuisine",
          sameAs: "https://en.wikipedia.org/wiki/French_cuisine",
        },
        {
          "@type": "Thing",
          name: "Broth",
          sameAs: "https://en.wikipedia.org/wiki/Broth",
        },
        {
          "@type": "Thing",
          name: "Provençal cuisine",
          sameAs: "https://en.wikipedia.org/wiki/Proven%C3%A7al_cuisine",
        },
      ],
    },
  ],
};

export const sparklingWinesArticleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.clementCariot,
    breadcrumbSchema("unique-sparkling-wines", "Unique Sparkling Wines"),
    webpageSchema(
      "blog",
      "Unique Sparkling Wines | Bleu Provence",
      "Bleu Provence spotlights a Naples Press article on sparkling wines, featuring insights from Clément Cariot on production methods, blind tastings, gastronomic pairings, and authentic Champagne selection.",
      "unique-sparkling-wines",
      "article"
    ),
    ...createBlogImageTriplet("unique-sparkling-wines", [
      {
        path: "/images/schema/unique-sparkling-wines/champagne-16x9.jpg",
        width: 1900,
        height: 1068,
        caption: "Champagne glass tray",
      },
      {
        path: "/images/schema/unique-sparkling-wines/champagne-4x3.jpg",
        width: 1706,
        height: 1280,
        caption: "Champagne glass tray",
      },
      {
        path: "/images/schema/unique-sparkling-wines/champagne-1x1.jpg",
        width: 1280,
        height: 1280,
        caption: "Champagne glass tray",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/unique-sparkling-wines#article`,
      headline: "Experience the Sensation of Unique Sparkling Wines",
      description:
        "Bleu Provence spotlights a Naples Press article on sparkling wines, featuring insights from sommelier Clément Cariot on production methods, blind tastings, gastronomic pairings, and expert tips for authentic Champagne selection.",
      url: `${SITE_URL}/blog/unique-sparkling-wines`,
      inLanguage: "en-US",
      datePublished: "2025-12-31T00:00:00-05:00",
      dateModified: "2025-12-31T00:00:00-05:00",
      wordCount: 343,
      articleSection: "Wine & Sommelier Insights",
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      contributor: { "@id": `${SITE_URL}/#clement-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      image: [
        { "@id": `${SITE_URL}/blog/unique-sparkling-wines#primaryimage` },
        { "@id": `${SITE_URL}/blog/unique-sparkling-wines#image1` },
        { "@id": `${SITE_URL}/blog/unique-sparkling-wines#image2` },
      ],
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/unique-sparkling-wines#webpage`,
      },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      citation: {
        "@type": "NewsArticle",
        headline: "Experience the Sensation of Unique Sparkling Wines",
        datePublished: "2025-12-31",
        image: [
          {
            "@type": "ImageObject",
            "@id": `${SITE_URL}/blog/unique-sparkling-wines#citation-image-16x9`,
            url: `${SITE_URL}/images/schema/unique-sparkling-wines/sparkling-wine-article-16x9.jpg`,
            contentUrl: `${SITE_URL}/images/schema/unique-sparkling-wines/sparkling-wine-article-16x9.jpg`,
            width: 1279,
            height: 719,
            caption: "Sparkling wine being poured into a glass",
          },
          {
            "@type": "ImageObject",
            "@id": `${SITE_URL}/blog/unique-sparkling-wines#citation-image-4x3`,
            url: `${SITE_URL}/images/schema/unique-sparkling-wines/sparkling-wine-article-4x3.jpg`,
            contentUrl: `${SITE_URL}/images/schema/unique-sparkling-wines/sparkling-wine-article-4x3.jpg`,
            width: 1279,
            height: 959,
            caption: "Sparkling wine being poured into a glass",
          },
          {
            "@type": "ImageObject",
            "@id": `${SITE_URL}/blog/unique-sparkling-wines#citation-image-1x1`,
            url: `${SITE_URL}/images/schema/unique-sparkling-wines/sparkling-wine-article-1x1.jpg`,
            contentUrl: `${SITE_URL}/images/schema/unique-sparkling-wines/sparkling-wine-article-1x1.jpg`,
            width: 1280,
            height: 1280,
            caption: "Sparkling wine being poured into a glass",
          },
        ],
        author: {
          "@type": "Person",
          name: "Nicole Carbon",
          jobTitle: "Freelance Writer and Editor",
          url: "https://www.clippings.me/users/nicolecarbon",
          sameAs: [
            "https://www.facebook.com/nicole.carbon",
            "https://www.clippings.me/users/nicolecarbon",
            "https://x.com/NicCarbon",
          ],
        },
        publisher: {
          "@type": "NewsMediaOrganization",
          name: "Naples Press",
          url: "https://www.naplespress.com",
        },
        url: "https://www.naplespress.com/arts-living/food-flavor/experience-the-sensation-of-unique-sparkling-wines/article_b636deb0-4a56-4416-98c7-f4a383554106.html",
      },
      about: [
        {
          "@type": "Thing",
          name: "Sparkling Wine",
          sameAs: "https://en.wikipedia.org/wiki/Sparkling_wine",
        },
        {
          "@type": "Thing",
          name: "Champagne",
          sameAs: "https://en.wikipedia.org/wiki/Champagne",
        },
        {
          "@type": "Thing",
          name: "Traditional Method (Méthode Champenoise)",
          sameAs: "https://en.wikipedia.org/wiki/Traditional_method",
        },
      ],
    },
  ],
};

export const frenchTermsArticleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    breadcrumbSchema(
      "french-culinary-terms-bleu-provence",
      "French Culinary Terms"
    ),
    webpageSchema(
      "blog",
      "Discover the Poetry of the Menu: French Terms at Bleu Provence",
      "Bleu Provence decodes five essential French culinary terms — à la plancha, Béarnaise, beurre blanc, confit, and tartare — unveiling techniques, origins, and signature dishes.",
      "french-culinary-terms-bleu-provence",
      "article"
    ),
    ...createBlogImageTriplet("french-culinary-terms-bleu-provence", [
      {
        path: "/images/schema/culinary-terms/bernaise-16x9.jpg",
        width: 1700,
        height: 953,
        caption: "Béarnaise sauce in a white bowl",
      },
      {
        path: "/images/schema/culinary-terms/bernaise-4x3.jpg",
        width: 1700,
        height: 1275,
        caption: "Béarnaise sauce in a white bowl",
      },
      {
        path: "/images/schema/culinary-terms/bernaise-1x1.jpg",
        width: 1700,
        height: 1700,
        caption: "Béarnaise sauce in a white bowl",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/french-culinary-terms-bleu-provence#article`,
      url: `${SITE_URL}/blog/french-culinary-terms-bleu-provence`,
      headline: "Discover the Poetry of the Menu: French Terms at Bleu Provence",
      alternativeHeadline:
        "À la Plancha, Béarnaise, Beurre Blanc, Confit, Tartare Explained",
      description:
        "Bleu Provence decodes five essential French culinary terms from our menu: à la plancha, sauce Béarnaise, beurre blanc, confit, and tartare—unveiling techniques, origins, and signature dishes.",
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2025-11-29T00:00:00-05:00",
      dateModified: "2025-11-29T00:00:00-05:00",
      wordCount: 548,
      inLanguage: "en-US",
      articleSection: "French Culinary Terms",
      image: [
        {
          "@id": `${SITE_URL}/blog/french-culinary-terms-bleu-provence#primaryimage`,
        },
        { "@id": `${SITE_URL}/blog/french-culinary-terms-bleu-provence#image1` },
        { "@id": `${SITE_URL}/blog/french-culinary-terms-bleu-provence#image2` },
      ],
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/french-culinary-terms-bleu-provence#webpage`,
      },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      about: [
        {
          "@type": "Thing",
          name: "À la Plancha",
          sameAs: "https://en.wikipedia.org/wiki/Flattop_grill",
        },
        {
          "@type": "Thing",
          name: "Sauce Béarnaise",
          sameAs: "https://en.wikipedia.org/wiki/B%C3%A9arnaise_sauce",
        },
        {
          "@type": "Thing",
          name: "Beurre Blanc",
          sameAs: "https://en.wikipedia.org/wiki/Beurre_blanc",
        },
        {
          "@type": "Thing",
          name: "Confit",
          sameAs: "https://en.wikipedia.org/wiki/Confit",
        },
        {
          "@type": "Thing",
          name: "Steak Tartare",
          sameAs: "https://en.wikipedia.org/wiki/Steak_tartare",
        },
      ],
    },
  ],
};

export const mediterraneanDietSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    breadcrumbSchema(
      "the-secrets-of-the-mediterranean-diet",
      "The Secrets of the Mediterranean Diet"
    ),
    webpageSchema(
      "blog",
      "The Secrets of the Mediterranean Diet | Bleu Provence",
      "Bleu Provence unveils the six pillars of the Mediterranean diet — olive oil, fruits & vegetables, fish & shellfish, meats, whole grains, and herbs — embodied in signature Provençal dishes.",
      "the-secrets-of-the-mediterranean-diet",
      "article"
    ),
    ...createBlogImageTriplet("the-secrets-of-the-mediterranean-diet", [
      {
        path: "/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-16x9.jpg",
        width: 1918,
        height: 1078,
        caption: "Mediterranean vegetables on a table",
      },
      {
        path: "/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-4x3.jpg",
        width: 1659,
        height: 1244,
        caption: "Mediterranean vegetables on a table",
      },
      {
        path: "/images/schema/mediterranean-diet/the-secrets-of-the-mediterranean-diet-1x1.jpg",
        width: 1244,
        height: 1244,
        caption: "Mediterranean vegetables on a table",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/the-secrets-of-the-mediterranean-diet#article`,
      headline: "The Secrets of the Mediterranean Diet",
      alternativeHeadline: "Six Pillars of Bleu Provence's Provençal Cuisine",
      description:
        "Bleu Provence unveils the six pillars of the Mediterranean diet — olive oil, fruits & vegetables, fish & shellfish, occasional meats, whole grains & legumes, and fresh herbs — embodied in dishes like bouillabaisse, Wagyu Bourguignon, and duck confit.",
      url: `${SITE_URL}/blog/the-secrets-of-the-mediterranean-diet`,
      inLanguage: "en-US",
      datePublished: "2025-11-28T00:00:00-05:00",
      dateModified: "2025-11-28T00:00:00-05:00",
      wordCount: 541,
      articleSection: "Nutrition & Wellness",
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      image: [
        {
          "@id": `${SITE_URL}/blog/the-secrets-of-the-mediterranean-diet#primaryimage`,
        },
        {
          "@id": `${SITE_URL}/blog/the-secrets-of-the-mediterranean-diet#image1`,
        },
        {
          "@id": `${SITE_URL}/blog/the-secrets-of-the-mediterranean-diet#image2`,
        },
      ],
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/the-secrets-of-the-mediterranean-diet#webpage`,
      },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      about: [
        {
          "@type": "Thing",
          name: "Mediterranean Diet",
          sameAs: "https://en.wikipedia.org/wiki/Mediterranean_diet",
        },
        {
          "@type": "Thing",
          name: "Olive Oil",
          sameAs: "https://en.wikipedia.org/wiki/Olive_oil",
        },
        {
          "@type": "Thing",
          name: "Vegetables",
          sameAs: "https://en.wikipedia.org/wiki/Vegetable",
        },
        {
          "@type": "Thing",
          name: "Fruit",
          sameAs: "https://en.wikipedia.org/wiki/Fruit",
        },
        {
          "@type": "Thing",
          name: "Seafood",
          sameAs: "https://en.wikipedia.org/wiki/Seafood",
        },
        {
          "@type": "Thing",
          name: "Whole Grain",
          sameAs: "https://en.wikipedia.org/wiki/Whole_grain",
        },
        {
          "@type": "Thing",
          name: "Legume",
          sameAs: "https://en.wikipedia.org/wiki/Legume",
        },
        {
          "@type": "Thing",
          name: "Culinary Herbs",
          sameAs: "https://en.wikipedia.org/wiki/Herb",
        },
      ],
    },
  ],
};

export const winePairingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.clementCariot,
    authors.kevinCariot,
    breadcrumbSchema("food-wine-pairing", "Food & Wine Pairing"),
    webpageSchema(
      "blog",
      "Food & Wine Pairing | Bleu Provence",
      "Sommelier Clément Cariot shares Bleu Provence's six food-wine pairing principles — acidity balance, power matching, flavor threads, texture harmony, sweet-savory care, and Champagne versatility.",
      "food-wine-pairing",
      "article"
    ),
    ...createBlogImageTriplet("food-wine-pairing", [
      {
        path: "/images/schema/food-wine-pairing/food-wine-pairing-16x9.jpg",
        width: 1899,
        height: 1068,
        caption: "Food and wine pairing at Bleu Provence",
      },
      {
        path: "/images/schema/food-wine-pairing/food-wine-pairing-4x3.jpg",
        width: 1543,
        height: 1158,
        caption: "Food and wine pairing at Bleu Provence",
      },
      {
        path: "/images/schema/food-wine-pairing/food-wine-pairing-1x1.jpg",
        width: 995,
        height: 995,
        caption: "Food and wine pairing at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/food-wine-pairing#article`,
      headline:
        "Food & Wine Pairing: The Art of Perfect Harmony at Bleu Provence",
      alternativeHeadline:
        "Clément & Kevin Cariot's 6 Rules for Acidity, Intensity & Flavors",
      description:
        "Sommelier Clément Cariot shares Bleu Provence's food-wine pairing principles: acidity balance, power matching, flavor threads, texture harmony, sweet-savory care, and Champagne versatility.",
      url: `${SITE_URL}/blog/food-wine-pairing`,
      inLanguage: "en-US",
      datePublished: "2025-11-27T00:00:00-05:00",
      dateModified: "2025-11-27T00:00:00-05:00",
      wordCount: 336,
      articleSection: "Wine & Sommelier Insights",
      author: { "@id": `${SITE_URL}/#clement-cariot` },
      contributor: { "@id": `${SITE_URL}/#kevin-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      image: [
        { "@id": `${SITE_URL}/blog/food-wine-pairing#primaryimage` },
        { "@id": `${SITE_URL}/blog/food-wine-pairing#image1` },
        { "@id": `${SITE_URL}/blog/food-wine-pairing#image2` },
      ],
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/food-wine-pairing#webpage`,
      },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      about: [
        {
          "@type": "Thing",
          name: "Food & Wine Pairing",
          sameAs: "https://en.wikipedia.org/wiki/Wine_and_food_pairing",
        },
        {
          "@type": "Thing",
          name: "Sommelier",
          sameAs: "https://en.wikipedia.org/wiki/Sommelier",
        },
        {
          "@type": "Thing",
          name: "French Wine",
          sameAs: "https://en.wikipedia.org/wiki/French_wine",
        },
      ],
    },
  ],
};

export const cariotFamilyHistorySchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.jacquesCariot,
    authors.lysielleCariot,
    authors.clementCariot,
    authors.kevinCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "since-1999-cariot-family-bleu-provence-crayton-cove",
      "Since 1999: The Cariot Family Story"
    ),
    webpageSchema(
      "blog",
      "Since 1999: How the Cariot Family Brought the Spirit of Provence to Crayton Cove | Bleu Provence",
      "Discover how Jacques and Lysielle Cariot brought the spirit of Provence (joie de vivre, sunshine, the Mediterranean diet, and l’art de vivre) to Crayton Cove in 1999, and how their family carries the bistro legacy forward.",
      "since-1999-cariot-family-bleu-provence-crayton-cove",
      "article"
    ),
    ...createBlogImageTriplet(
      "since-1999-cariot-family-bleu-provence-crayton-cove",
      [
        {
          path: "/images/schema/farm/famille_cariot_16x9.jpg",
          width: 1200,
          height: 675,
          caption: "The Cariot family gathered around a Provençal table at Sanctuary Organic Farm",
        },
        {
          path: "/images/schema/farm/famille_cariot_4x3.jpg",
          width: 1200,
          height: 900,
          caption: "The Cariot family gathered around a Provençal table at Sanctuary Organic Farm",
        },
        {
          path: "/images/schema/farm/famille_cariot_1x1.jpg",
          width: 1200,
          height: 1200,
          caption: "The Cariot family gathered around a Provençal table at Sanctuary Organic Farm",
        },
      ]
    ),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/since-1999-cariot-family-bleu-provence-crayton-cove#article`,
      headline:
        "Since 1999: How the Cariot Family Brought the Spirit of Provence to Crayton Cove",
      alternativeHeadline:
        "The Cariot Family Legacy at Bleu Provence in Old Naples",
      description:
        "Discover how Jacques and Lysielle Cariot brought the spirit of Provence (joie de vivre, sunshine, the Mediterranean diet, and l’art de vivre) to Crayton Cove in 1999, and how their family carries the bistro legacy forward.",
      url: `${SITE_URL}/blog/since-1999-cariot-family-bleu-provence-crayton-cove`,
      inLanguage: "en-US",
      datePublished: "2026-12-18T00:00:00-05:00",
      dateModified: "2026-12-20T00:00:00-05:00",
      wordCount: 1174,
      articleSection: "Our Story & Heritage",
      keywords: [
        "Bleu Provence",
        "Cariot Family",
        "Crayton Cove",
        "Old Naples French Restaurant",
        "Bistrot Provençal",
        "L'Art de Vivre Provençal",
        "Joie de Vivre",
        "Mediterranean Diet",
        "Jacques and Lysielle Cariot",
        "Clément and Kevin Cariot",
        "Chef Gaspard Toulouppe",
        "Sanctuary Organic Farm",
        "Wine Spectator Grand Award",
        "Provençal Cuisine",
      ],
      author: { "@id": `${SITE_URL}/#restaurant` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      image: [
        {
          "@id": `${SITE_URL}/blog/since-1999-cariot-family-bleu-provence-crayton-cove#primaryimage`,
        },
        {
          "@id": `${SITE_URL}/blog/since-1999-cariot-family-bleu-provence-crayton-cove#image1`,
        },
        {
          "@id": `${SITE_URL}/blog/since-1999-cariot-family-bleu-provence-crayton-cove#image2`,
        },
      ],
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/since-1999-cariot-family-bleu-provence-crayton-cove#webpage`,
      },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      about: [
        {
          "@type": "Thing",
          name: "Provençal cuisine",
          sameAs: "https://en.wikipedia.org/wiki/Proven%C3%A7al_cuisine",
        },
        {
          "@type": "Thing",
          name: "French cuisine",
          sameAs: "https://en.wikipedia.org/wiki/French_cuisine",
        },
        {
          "@type": "Thing",
          name: "Naples, Florida",
          sameAs: "https://en.wikipedia.org/wiki/Naples,_Florida",
        },
        {
          "@type": "Thing",
          name: "French wine",
          sameAs: "https://en.wikipedia.org/wiki/French_wine",
        },
        {
          "@type": "Thing",
          name: "Farm-to-table",
          sameAs: "https://en.wikipedia.org/wiki/Farm-to-table",
        },
        {
          "@type": "Thing",
          name: "Wine Spectator",
          sameAs: "https://en.wikipedia.org/wiki/Wine_Spectator",
        },
      ],
      mentions: [
        { "@id": `${SITE_URL}/#jacques-cariot` },
        { "@id": `${SITE_URL}/#lysielle-cariot` },
        { "@id": `${SITE_URL}/#clement-cariot` },
        { "@id": `${SITE_URL}/#kevin-cariot` },
        { "@id": `${SITE_URL}/#gaspard-toulouppe` },
        {
          "@type": ["Place", "Organization"],
          "@id": `${SITE_URL}/farm#farm`,
          name: "Sanctuary Organic Farm",
          url: `${SITE_URL}/farm`,
        },
        {
          "@type": ["Store", "LiquorStore"],
          "@id": `${SITE_URL}/#wine-shop`,
          name: "Bleu Provence Fine Wines",
          url: "https://www.bleuprovencefinewines.com",
        },
      ],
    },
  ],
};

export const wineSpectatorGrandAwardSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.jacquesCariot,
    authors.lysielleCariot,
    authors.clementCariot,
    breadcrumbSchema(
      "bleu-provence-receives-wine-spectators-grand-award",
      "Bleu Provence Receives Wine Spectator's Grand Award for the 11th Consecutive Year"
    ),
    webpageSchema(
      "blog",
      "Bleu Provence Receives Wine Spectator's Grand Award for the 11th Consecutive Year | Bleu Provence",
      "From 2015 to 2026, Bleu Provence has once again been honored with Wine Spectator's Grand Award — standing among 99 restaurants worldwide and just 4 in Florida.",
      "bleu-provence-receives-wine-spectators-grand-award",
      "article"
    ),
    ...createBlogImageTriplet(
      "bleu-provence-receives-wine-spectators-grand-award",
      [
        {
          path: "/images/schema/wine-spectator-grand-award-2026/wine-spectator-grand-award-2026-16x9.jpg",
          width: 1252,
          height: 704,
          caption:
            "Bleu Provence Wine Spectator Grand Award 2026 celebration",
        },
        {
          path: "/images/schema/wine-spectator-grand-award-2026/wine-spectator-grand-award-2026-4x3.jpg",
          width: 939,
          height: 704,
          caption:
            "Bleu Provence Wine Spectator Grand Award 2026 celebration",
        },
        {
          path: "/images/schema/wine-spectator-grand-award-2026/wine-spectator-grand-award-2026-1x1.jpg",
          width: 704,
          height: 704,
          caption:
            "Bleu Provence Wine Spectator Grand Award 2026 celebration",
        },
      ]
    ),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/bleu-provence-receives-wine-spectators-grand-award#article`,
      headline:
        "Bleu Provence Receives Wine Spectator's Grand Award for the 11th Consecutive Year",
      alternativeHeadline:
        "Eleven Consecutive Years Among the World's Finest Wine Lists (2015–2026)",
      description:
        "From 2015 to 2026, Bleu Provence has once again been honored with Wine Spectator's Grand Award — marking 11 consecutive years among the world's finest wine programs with over 3,000 curated references.",
      url: `${SITE_URL}/blog/bleu-provence-receives-wine-spectators-grand-award`,
      inLanguage: "en-US",
      datePublished: "2026-07-01T00:00:00-04:00",
      dateModified: "2026-07-01T00:00:00-04:00",
      wordCount: 796,
      articleSection: "Wine & Sommelier Insights",
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      image: [
        {
          "@id": `${SITE_URL}/blog/bleu-provence-receives-wine-spectators-grand-award#primaryimage`,
        },
        {
          "@id": `${SITE_URL}/blog/bleu-provence-receives-wine-spectators-grand-award#image1`,
        },
        {
          "@id": `${SITE_URL}/blog/bleu-provence-receives-wine-spectators-grand-award#image2`,
        },
      ],
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/bleu-provence-receives-wine-spectators-grand-award#webpage`,
      },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      about: [
        {
          "@type": "Thing",
          name: "Wine Spectator",
          sameAs: "https://en.wikipedia.org/wiki/Wine_Spectator",
        },
        {
          "@type": "Thing",
          name: "Wine cellar",
          sameAs: "https://en.wikipedia.org/wiki/Wine_cellar",
        },
        {
          "@type": "Thing",
          name: "French wine",
          sameAs: "https://en.wikipedia.org/wiki/French_wine",
        },
      ],
      mentions: [
        { "@id": `${SITE_URL}/#jacques-cariot` },
        { "@id": `${SITE_URL}/#lysielle-cariot` },
        { "@id": `${SITE_URL}/#clement-cariot` },
      ],
    },
  ],
};

export const fiveProvencalIngredientsSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    breadcrumbSchema(
      "five-provencal-ingredients",
      "Five Provençal Ingredients We Could Not Cook Without"
    ),
    webpageSchema(
      "blog",
      "Five Provençal Ingredients We Could Not Cook Without | Bleu Provence",
      "Olive oil, garlic, thyme, rosemary, and saffron: five humble ingredients that carry the warmth, fragrance, and memory of Provence into our kitchen.",
      "five-provencal-ingredients",
      "article"
    ),
    ...createBlogImageTriplet("five-provencal-ingredients", [
      {
        path: "/images/schema/five-provencal-ingredients/provencal-ingredients-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Essential Provençal ingredients at Bleu Provence",
      },
      {
        path: "/images/schema/five-provencal-ingredients/provencal-ingredients-4x3.jpg",
        width: 569,
        height: 427,
        caption: "Essential Provençal ingredients at Bleu Provence",
      },
      {
        path: "/images/schema/five-provencal-ingredients/provencal-ingredients-1x1.jpg",
        width: 427,
        height: 427,
        caption: "Essential Provençal ingredients at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/five-provencal-ingredients#article`,
      headline: "Five Provençal Ingredients We Could Not Cook Without",
      alternativeHeadline:
        "Olive Oil, Garlic, Thyme, Rosemary, and Saffron in Provençal Cuisine",
      description:
        "Olive oil, garlic, thyme, rosemary, and saffron: five humble ingredients that carry the warmth, fragrance, and memory of Provence into the Bleu Provence kitchen.",
      url: `${SITE_URL}/blog/five-provencal-ingredients`,
      inLanguage: "en-US",
      datePublished: "2026-08-03T00:00:00-04:00",
      dateModified: "2026-08-03T00:00:00-04:00",
      wordCount: 740,
      articleSection: "Provençal Cuisine & Ingredients",
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      image: [
        { "@id": `${SITE_URL}/blog/five-provencal-ingredients#primaryimage` },
        { "@id": `${SITE_URL}/blog/five-provencal-ingredients#image1` },
        { "@id": `${SITE_URL}/blog/five-provencal-ingredients#image2` },
      ],
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/five-provencal-ingredients#webpage`,
      },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      about: [
        {
          "@type": "Thing",
          name: "Provençal cuisine",
          sameAs: "https://en.wikipedia.org/wiki/Proven%C3%A7al_cuisine",
        },
        {
          "@type": "Thing",
          name: "Olive oil",
          sameAs: "https://en.wikipedia.org/wiki/Olive_oil",
        },
        {
          "@type": "Thing",
          name: "Garlic",
          sameAs: "https://en.wikipedia.org/wiki/Garlic",
        },
        {
          "@type": "Thing",
          name: "Thyme",
          sameAs: "https://en.wikipedia.org/wiki/Thyme",
        },
        {
          "@type": "Thing",
          name: "Rosemary",
          sameAs: "https://en.wikipedia.org/wiki/Rosemary",
        },
        {
          "@type": "Thing",
          name: "Saffron",
          sameAs: "https://en.wikipedia.org/wiki/Saffron",
        },
      ],
    },
  ],
};

export const meetChefGaspardSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    authors.jacquesCariot,
    authors.lysielleCariot,
    breadcrumbSchema(
      "meet-chef-gaspard-toulouppe",
      "Meet Chef Gaspard Toulouppe: A Provençal Heart in Naples"
    ),
    webpageSchema(
      "blog",
      "Meet Chef Gaspard Toulouppe: A Provençal Heart in Naples | Bleu Provence",
      "From the Mediterranean shores of Marseille to the kitchen of Bleu Provence in Naples, Chef Gaspard Toulouppe shares the memories, values, and ingredients that shape his cuisine.",
      "meet-chef-gaspard-toulouppe",
      "article"
    ),
    ...createBlogImageTriplet("meet-chef-gaspard-toulouppe", [
      {
        path: "/images/schema/meet-chef-gaspard-toulouppe/chef-gaspard-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Executive Chef Gaspard Toulouppe at Bleu Provence",
      },
      {
        path: "/images/schema/meet-chef-gaspard-toulouppe/chef-gaspard-4x3.jpg",
        width: 569,
        height: 427,
        caption: "Executive Chef Gaspard Toulouppe at Bleu Provence",
      },
      {
        path: "/images/schema/meet-chef-gaspard-toulouppe/chef-gaspard-1x1.jpg",
        width: 427,
        height: 427,
        caption: "Executive Chef Gaspard Toulouppe at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/meet-chef-gaspard-toulouppe#article`,
      headline: "Meet Chef Gaspard Toulouppe: A Provençal Heart in Naples",
      alternativeHeadline:
        "From Marseille to Naples: Inside Executive Chef Gaspard Toulouppe's Kitchen",
      description:
        "From the Mediterranean shores of Marseille to the kitchen of Bleu Provence in Naples, Executive Chef Gaspard Toulouppe shares the memories, values, and farm-to-table ingredients that shape his cuisine.",
      url: `${SITE_URL}/blog/meet-chef-gaspard-toulouppe`,
      inLanguage: "en-US",
      datePublished: "2026-07-29T00:00:00-04:00",
      dateModified: "2026-07-29T00:00:00-04:00",
      wordCount: 673,
      articleSection: "Chef & Team Profiles",
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      contributor: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      image: [
        { "@id": `${SITE_URL}/blog/meet-chef-gaspard-toulouppe#primaryimage` },
        { "@id": `${SITE_URL}/blog/meet-chef-gaspard-toulouppe#image1` },
        { "@id": `${SITE_URL}/blog/meet-chef-gaspard-toulouppe#image2` },
      ],
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/meet-chef-gaspard-toulouppe#webpage`,
      },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      about: [
        { "@id": `${SITE_URL}/#gaspard-toulouppe` },
        {
          "@type": "Thing",
          name: "Provençal cuisine",
          sameAs: "https://en.wikipedia.org/wiki/Proven%C3%A7al_cuisine",
        },
        {
          "@type": "Thing",
          name: "Marseille",
          sameAs: "https://en.wikipedia.org/wiki/Marseille",
        },
      ],
      mentions: [
        { "@id": `${SITE_URL}/#lysielle-cariot` },
        { "@id": `${SITE_URL}/#jacques-cariot` },
      ],
    },
  ],
};
