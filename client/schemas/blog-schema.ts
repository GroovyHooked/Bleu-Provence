import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  createBreadcrumbSchema,
} from "./schema-constants";

const BLOG_URL = `${SITE_URL}/blog`;

export interface BlogSchemaItem {
  name: string;
  slug: string;
}

/**
 * Dynamically generates the Blog/News CollectionPage JSON-LD so that ItemList
 * always matches the exact items rendered on /blog (active events, articles,
 * and archived past events).
 */
export function generateBlogSchema(items: BlogSchemaItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteRef,
      restaurantRef,
      createBreadcrumbSchema(`${BLOG_URL}#breadcrumb`, [
        { name: "Home", item: `${SITE_URL}/` },
        { name: "News & Events", item: BLOG_URL },
      ]),
      {
        "@type": ["CollectionPage", "Blog"],
        "@id": `${BLOG_URL}#webpage`,
        url: BLOG_URL,
        name: "News, Events & Culinary Journal | Bleu Provence Naples",
        description:
          "Explore upcoming events, seasonal holiday menus, wine tastings, and French culinary stories from Bleu Provence in Crayton Cove, Old Naples, FL.",
        inLanguage: "en-US",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        publisher: {
          "@id": `${SITE_URL}/#restaurant`,
        },
        breadcrumb: {
          "@id": `${BLOG_URL}#breadcrumb`,
        },
        mainEntity: {
          "@id": `${BLOG_URL}#item-list`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${BLOG_URL}#item-list`,
        name: "News, Events & Articles from Bleu Provence",
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        numberOfItems: items.length,
        itemListElement: items.map((entry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: entry.name,
          url: `${BLOG_URL}/${entry.slug}`,
        })),
      },
    ],
  };
}
