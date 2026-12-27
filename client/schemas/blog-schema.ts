import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  createBreadcrumbSchema,
} from "./schema-constants";

const BLOG_URL = `${SITE_URL}/blog`;

const blogItems = [
  {
    name: "New Year's Eve Specials: Celebrate la Saint-Sylvestre at Bleu Provence",
    url: `${BLOG_URL}/new-years-eve-specials`,
  },
  {
    name: "Christmas Eve Specials: Celebrate Le Réveillon de Noël at Bleu Provence",
    url: `${BLOG_URL}/christmas-eve-specials-2026`,
  },
  {
    name: "Wagyu Monday: A Gourmet Start to the Week at Bleu Provence",
    url: `${BLOG_URL}/wagyu-monday`,
  },
  {
    name: "Chef Gaspard's Wagyu Beef Wellington Returns",
    url: `${BLOG_URL}/beef-wellington`,
  },
  {
    name: "Sizzle Dining 2026: Our September Menus",
    url: `${BLOG_URL}/sizzle-dining-2026-menus`,
  },
  {
    name: "An Evening of Electric Violin with Sarah Ball | September 16, 2026",
    url: `${BLOG_URL}/electric-violin-sarah-ball`,
  },
  {
    name: "Provençal Family Tradition: 50% Off Under 18s + Free Dessert — Aug. 9 & 16",
    url: `${BLOG_URL}/from-our-family-to-yours`,
  },
  {
    name: "Five Provençal Ingredients We Could Not Cook Without",
    url: `${BLOG_URL}/five-provencal-ingredients`,
  },
  {
    name: "Meet Chef Gaspard Toulouppe: A Provençal Heart in Naples",
    url: `${BLOG_URL}/meet-chef-gaspard-toulouppe`,
  },
  {
    name: "Bleu Provence Receives Wine Spectator's Grand Award for the 11th Consecutive Year",
    url: `${BLOG_URL}/bleu-provence-receives-wine-spectators-grand-award`,
  },
  {
    name: "Father's Day Special | June 21, 2026",
    url: `${BLOG_URL}/fathers-day`,
  },
  {
    name: "States of Summer | A Culinary Journey Across America",
    url: `${BLOG_URL}/states-of-summer`,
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
    name: "Mother's Day at Bleu Provence",
    url: `${BLOG_URL}/mothers-day`,
  },
  {
    name: "Since 1999: How the Cariot Family Brought the Spirit of Provence to Crayton Cove",
    url: `${BLOG_URL}/since-1999-cariot-family-bleu-provence-crayton-cove`,
  },
  {
    name: "Chef Gaspard's Easter Menu | April 5, 2026",
    url: `${BLOG_URL}/easter-menu`,
  },
  {
    name: "The Three Pillars of Our Cuisine: Our Base Broths",
    url: `${BLOG_URL}/the-three-pillars-of-our-cuisine`,
  },
  {
    name: "Bleu Provence Supports the Freedom Waters Foundation",
    url: `${BLOG_URL}/bleu-provence-supports-freedom-waters-foundation`,
  },
  {
    name: "A Valentine's Day Feast at Bleu Provence",
    url: `${BLOG_URL}/valentines-day-specials`,
  },
  {
    name: "Experience the Sensation of Unique Sparkling Wines",
    url: `${BLOG_URL}/unique-sparkling-wines`,
  },
  {
    name: "Christmas Eve's Specials",
    url: `${BLOG_URL}/christmas-eves-specials`,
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
