import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  createBreadcrumbSchema,
} from "./schema-constants";

const BLOG_URL = `${SITE_URL}/blog`;

const blogItems = [
  {
    name: "Chef Gaspard's Wagyu Beef Wellington Returns",
    url: `${BLOG_URL}/beef-wellington`,
  },
  {
    name: "Chef Gaspard's Signature Dover Sole Meunière – Fridays This Season",
    url: `${BLOG_URL}/dover-sole`,
  },
  {
    name: "Exclusive Happy Hour: Joie de Vivre at Bleu Provence",
    url: `${BLOG_URL}/happy-hour`,
  },
  {
    name: "Discover Early Dining at Bleu Provence – 20% Off",
    url: `${BLOG_URL}/early-dining`,
  },
  {
    name: "Chef Gaspard's Easter Menu | April 5, 2026",
    url: `${BLOG_URL}/easter-menu`,
  },
  {
    name: "Mother's Day at Bleu Provence",
    url: `${BLOG_URL}/mothers-day`,
  },
  {
    name: "Since 1999: How the Cariot Family Brought the Spirit of Provence to Crayton Cove",
    url: `${BLOG_URL}/since-1999-cariot-family-bleu-provence-crayton-cove`,
  },
  {
    name: "The Three Pillars of Our Cuisine: Our Base Broths",
    url: `${BLOG_URL}/the-three-pillars-of-our-cuisine`,
  },
  {
    name: "Experience the Sensation of Unique Sparkling Wines",
    url: `${BLOG_URL}/unique-sparkling-wines`,
  },
  {
    name: "Discover the Poetry of the Menu: French Terms at Bleu Provence",
    url: `${BLOG_URL}/french-culinary-terms-bleu-provence`,
  },
  {
    name: "The Secrets of the Mediterranean Diet",
    url: `${BLOG_URL}/the-secrets-of-the-mediterranean-diet`,
  },
  {
    name: "Food & Wine Pairing: The Art of Perfect Harmony at Bleu Provence",
    url: `${BLOG_URL}/food-wine-pairing`,
  },
];

export const blogSchema = {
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
      name: "News & Events | Bleu Provence Naples",
      description:
        "Stay updated with the latest news, upcoming events, and culinary articles from Bleu Provence.",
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
      numberOfItems: blogItems.length,
      itemListElement: blogItems.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.name,
        url: entry.url,
      })),
    },
  ],
};
