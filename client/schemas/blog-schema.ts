import { PAGE_SEO } from "@/constants/seo";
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
      {
        "@type": "ImageObject",
        "@id": `${BLOG_URL}#primaryimage`,
        url: `${SITE_URL}${PAGE_SEO.blog.ogImage}`,
        contentUrl: `${SITE_URL}${PAGE_SEO.blog.ogImage}`,
        width: PAGE_SEO.blog.ogImageWidth,
        height: PAGE_SEO.blog.ogImageHeight,
        caption: PAGE_SEO.blog.ogImageAlt,
      },
      createBreadcrumbSchema(`${BLOG_URL}#breadcrumb`, [
        { name: "Home", item: `${SITE_URL}/` },
        { name: "News & Events", item: BLOG_URL },
      ]),
      {
        "@type": ["CollectionPage", "Blog"],
        "@id": `${BLOG_URL}#webpage`,
        url: BLOG_URL,
        name: PAGE_SEO.blog.title,
        description: PAGE_SEO.blog.description,
        inLanguage: "en-US",
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        publisher: {
          "@id": `${SITE_URL}/#restaurant`,
        },
        primaryImageOfPage: {
          "@id": `${BLOG_URL}#primaryimage`,
        },
        image: {
          "@id": `${BLOG_URL}#primaryimage`,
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
