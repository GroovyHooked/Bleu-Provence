import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  authors,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "./schema-constants";

const EVENT_TYPES = new Set(["Event", "FoodEvent", "MusicEvent"]);

function getReferenceTimestamp(): number {
  const ref =
    typeof __BUILD_TIMESTAMP__ !== "undefined"
      ? __BUILD_TIMESTAMP__
      : new Date().toISOString();
  const parsed = Date.parse(ref);
  return Number.isNaN(parsed) ? Date.now() : parsed;
}

/**
 * Removes expired Event/FoodEvent/MusicEvent nodes from a post's JSON-LD graph
 * so past events do not emit stale `EventScheduled` or `InStock` markup while
 * retaining their `BlogPosting`, `WebPage`, `BreadcrumbList`, and images.
 */
export function pruneExpiredEventSchema(
  schema: Record<string, any> | null,
): Record<string, any> | null {
  if (!schema || !Array.isArray(schema["@graph"])) return schema;

  const nowMs = getReferenceTimestamp();
  const removedEventIds = new Set<string>();

  const filteredGraph = schema["@graph"].filter((node: any) => {
    const types = Array.isArray(node?.["@type"])
      ? node["@type"]
      : [node?.["@type"]];
    const isEventNode = types.some((t: string) => EVENT_TYPES.has(t));
    if (!isEventNode) return true;

    const endStr = node.endDate || node.startDate;
    if (!endStr) return true;

    const endMs = Date.parse(endStr);
    if (!Number.isNaN(endMs) && endMs < nowMs) {
      if (node["@id"]) removedEventIds.add(node["@id"]);
      return false;
    }
    return true;
  });

  if (removedEventIds.size === 0) return schema;

  const articleNode = filteredGraph.find(
    (node: any) => node?.["@type"] === "BlogPosting" && node?.["@id"],
  );

  const updatedGraph = filteredGraph.map((node: any) => {
    if (
      node?.mainEntity?.["@id"] &&
      removedEventIds.has(node.mainEntity["@id"]) &&
      articleNode?.["@id"]
    ) {
      return {
        ...node,
        mainEntity: { "@id": articleNode["@id"] },
      };
    }
    return node;
  });

  return {
    ...schema,
    "@graph": updatedGraph,
  };
}

export function extractPrimaryImageFromSchema(
  schema: Record<string, any> | null | undefined,
): { url: string; width?: number; height?: number; caption?: string } | null {
  if (!schema || !Array.isArray(schema["@graph"])) return null;
  const img = schema["@graph"].find(
    (node: any) =>
      node?.["@type"] === "ImageObject" &&
      typeof node?.["@id"] === "string" &&
      node["@id"].endsWith("#primaryimage"),
  );
  if (!img?.url) return null;
  return {
    url: img.url,
    width: typeof img.width === "number" ? img.width : undefined,
    height: typeof img.height === "number" ? img.height : undefined,
    caption: typeof img.caption === "string" ? img.caption : undefined,
  };
}

let cachedBlogSchemas: Record<string, Record<string, any>> | null = null;
let cachedRecipeSchemas: Record<string, Record<string, any>> | null = null;

export async function loadBlogSchemaForSlug(
  slug: string,
): Promise<Record<string, any> | null> {
  if (!cachedBlogSchemas) {
    const [eventsSchema, articlesSchema] = await Promise.all([
      import("./events-schema"),
      import("./articles-schema"),
    ]);

    cachedBlogSchemas = {
      // Events
      "dover-sole": eventsSchema.doverSoleSchema,
      "happy-hour": eventsSchema.happyHourSchema,
      "early-dining": eventsSchema.earlyDiningSchema,
      "beef-wellington": eventsSchema.beefWellingtonEventSchema,
      "wagyu-monday": eventsSchema.wagyuMondaySchema,
      "easter-menu": eventsSchema.easterMenuSchema,
      "mothers-day": eventsSchema.mothersDay2026Schema,
      "bleu-provence-supports-freedom-waters-foundation":
        eventsSchema.freedomWatersEventSchema,
      "christmas-eve-specials": eventsSchema.christmasEveSchema,
      "electric-violin-sarah-ball": eventsSchema.electricViolinSarahBallSchema,
      "fathers-day": eventsSchema.fathersDay2026Schema,
      "from-our-family-to-yours": eventsSchema.fromOurFamilyToYoursSchema,
      "new-years-eve-specials": eventsSchema.newYearsEve2026Schema,
      "sizzle-dining-menus": eventsSchema.sizzleDiningSchema,
      "states-of-summer": eventsSchema.statesOfSummerSchema,
      "valentines-day-specials": eventsSchema.valentinesDay2026Schema,
      // Articles
      "the-three-pillars-of-our-cuisine": articlesSchema.chefArticleSchema,
      "unique-sparkling-wines": articlesSchema.sparklingWinesArticleSchema,
      "french-culinary-terms-bleu-provence":
        articlesSchema.frenchTermsArticleSchema,
      "the-secrets-of-the-mediterranean-diet":
        articlesSchema.mediterraneanDietSchema,
      "food-wine-pairing": articlesSchema.winePairingSchema,
      "since-1999-cariot-family-bleu-provence-crayton-cove":
        articlesSchema.cariotFamilyHistorySchema,
      "bleu-provence-receives-wine-spectators-grand-award":
        articlesSchema.wineSpectatorGrandAwardSchema,
      "five-provencal-ingredients":
        articlesSchema.fiveProvencalIngredientsSchema,
      "meet-chef-gaspard-toulouppe": articlesSchema.meetChefGaspardSchema,
    };
  }

  return pruneExpiredEventSchema(cachedBlogSchemas[slug] ?? null);
}

export async function loadRecipeSchemaForSlug(
  slug: string,
): Promise<Record<string, any> | null> {
  if (!cachedRecipeSchemas) {
    const recipesSchema = await import("./recipes-schema");
    cachedRecipeSchemas = {
      "artisanal-black-olive-provencal-tapenade": recipesSchema.tapenadeSchema,
      "lysielle-classic-quiche-lorraine": recipesSchema.quicheSchema,
      "lysielle-provencal-ratatouille": recipesSchema.ratatouilleSchema,
      "lysielle-lavender-creme-brulee": recipesSchema.lavenderCremeBruleeSchema,
      "chilled-tomato-soup": recipesSchema.chilledTomatoSoupSchema,
      "gratin-dauphinois": recipesSchema.gratinDauphinoisSchema,
      "boeuf-bourguignon": recipesSchema.boeufBourguignonSchema,
      "coq-au-vin": recipesSchema.coqAuVinSchema,
      "rouget-black-olive-tapenade-sauce-vierge":
        recipesSchema.rougetTapenadeSauceViergeSchema,
    };
  }

  return cachedRecipeSchemas[slug] ?? null;
}

export function buildFallbackBlogSchema(
  slug: string,
  meta: {
    title: string;
    excerpt: string;
    image?: string;
    fallbackImg?: string;
    date?: string;
    startDate?: string;
    author?: string;
  },
): Record<string, any> {
  const url = `${SITE_URL}/blog/${slug}`;
  const datePublished = meta.date || meta.startDate;
  const imagePath = meta.fallbackImg || meta.image;
  const imageUrl = imagePath
    ? imagePath.startsWith("http")
      ? imagePath
      : `${SITE_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`
    : `${SITE_URL}/og-image.jpg`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteRef,
      restaurantRef,
      createBreadcrumbSchema(`${url}#breadcrumb`, [
        { name: "Home", item: `${SITE_URL}/` },
        { name: "News & Events", item: `${SITE_URL}/blog` },
        { name: meta.title, item: url },
      ]),
      createWebPageSchema({
        url,
        name: `${meta.title} | Bleu Provence`,
        description: meta.excerpt,
        mainEntityId: `${url}#article`,
        breadcrumbId: `${url}#breadcrumb`,
        primaryImageId: `${url}#primaryimage`,
      }),
      {
        "@type": "ImageObject",
        "@id": `${url}#primaryimage`,
        url: imageUrl,
        contentUrl: imageUrl,
        caption: meta.title,
      },
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: meta.title,
        description: meta.excerpt,
        url,
        inLanguage: "en-US",
        ...(datePublished ? { datePublished, dateModified: datePublished } : {}),
        author: {
          "@type": "Organization",
          name: meta.author || "Bleu Provence Team",
        },
        publisher: { "@id": `${SITE_URL}/#restaurant` },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
        image: { "@id": `${url}#primaryimage` },
      },
    ],
  };
}

export function buildFallbackRecipeSchema(
  slug: string,
  meta: {
    title: string;
    excerpt: string;
    image?: string;
    fallbackImg?: string;
    date?: string;
  },
): Record<string, any> {
  const url = `${SITE_URL}/recipes/${slug}`;
  const imagePath = meta.fallbackImg || meta.image;
  const imageUrl = imagePath
    ? imagePath.startsWith("http")
      ? imagePath
      : `${SITE_URL}${imagePath.startsWith("/") ? imagePath : `/${imagePath}`}`
    : `${SITE_URL}/og-image.jpg`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteRef,
      restaurantRef,
      authors.lysielleCariot,
      createBreadcrumbSchema(`${url}#breadcrumb`, [
        { name: "Home", item: `${SITE_URL}/` },
        { name: "Recipes", item: `${SITE_URL}/recipes` },
        { name: meta.title, item: url },
      ]),
      createWebPageSchema({
        url,
        name: `${meta.title} | Bleu Provence`,
        description: meta.excerpt,
        mainEntityId: `${url}#recipe`,
        breadcrumbId: `${url}#breadcrumb`,
        primaryImageId: `${url}#primaryimage`,
      }),
      {
        "@type": "ImageObject",
        "@id": `${url}#primaryimage`,
        url: imageUrl,
        contentUrl: imageUrl,
        caption: meta.title,
      },
      {
        "@type": "Recipe",
        "@id": `${url}#recipe`,
        name: meta.title,
        description: meta.excerpt,
        url,
        inLanguage: "en-US",
        ...(meta.date ? { datePublished: meta.date } : {}),
        recipeCuisine: "French, Provençal",
        author: { "@id": `${SITE_URL}/#lysielle-cariot` },
        publisher: { "@id": `${SITE_URL}/#restaurant` },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        image: { "@id": `${url}#primaryimage` },
      },
    ],
  };
}
