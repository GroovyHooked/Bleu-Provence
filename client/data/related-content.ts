export interface RelatedEntry {
  slug: string;
  title: string;
  category: string;
  image: string;
  fallbackImg: string;
}

export const RELATED_ARTICLES: readonly RelatedEntry[] = [
  {
    slug: "since-1999-cariot-family-bleu-provence-crayton-cove",
    title: "Since 1999: The Cariot Family & Crayton Cove",
    category: "Heritage",
    image: "/images/blog/cariot-family.webp",
    fallbackImg: "/images/blog/cariot-family.jpg",
  },
  {
    slug: "bleu-provence-receives-wine-spectators-grand-award",
    title: "11th Consecutive Wine Spectator Grand Award",
    category: "Wine Cellar",
    image: "/images/blog/wine-spectator-grand-award-2026.webp",
    fallbackImg: "/images/blog/wine-spectator-grand-award-2026.jpg",
  },
  {
    slug: "meet-chef-gaspard-toulouppe",
    title: "Meet Chef Gaspard Toulouppe",
    category: "Kitchen",
    image: "/images/blog/chef-gaspard.webp",
    fallbackImg: "/images/blog/chef-gaspard.jpg",
  },
  {
    slug: "five-provencal-ingredients",
    title: "Five Provençal Ingredients We Could Not Cook Without",
    category: "Ingredients",
    image: "/images/blog/provencal-ingredients.webp",
    fallbackImg: "/images/blog/provencal-ingredients.jpg",
  },
  {
    slug: "the-three-pillars-of-our-cuisine",
    title: "The Three Pillars of Our Cuisine: Our Base Broths",
    category: "Technique",
    image: "/images/blog/chef_fish_portrait.webp",
    fallbackImg: "/images/blog/chef_fish_portrait.jpg",
  },
  {
    slug: "food-wine-pairing",
    title: "Food & Wine Pairing: The Art of Perfect Harmony",
    category: "Wine Cellar",
    image: "/images/blog/food-wine-pairing.webp",
    fallbackImg: "/images/blog/food-wine-pairing.jpg",
  },
  {
    slug: "french-culinary-terms-bleu-provence",
    title: "Discover the Poetry of the Menu: French Terms",
    category: "Culinary Guide",
    image: "/images/blog/bernaise.webp",
    fallbackImg: "/images/blog/bernaise.jpg",
  },
  {
    slug: "the-secrets-of-the-mediterranean-diet",
    title: "The Secrets of the Mediterranean Diet",
    category: "Provençal Lifestyle",
    image: "/images/blog/the-secrets-of-the-mediterranean-diet.webp",
    fallbackImg: "/images/blog/the-secrets-of-the-mediterranean-diet.jpg",
  },
  {
    slug: "unique-sparkling-wines",
    title: "Experience the Sensation of Unique Sparkling Wines",
    category: "Wine Cellar",
    image: "/images/blog/champagne.webp",
    fallbackImg: "/images/blog/champagne.jpg",
  },
] as const;

export const RELATED_RECIPES: readonly RelatedEntry[] = [
  {
    slug: "rouget-black-olive-tapenade-sauce-vierge",
    title: "Rouget with Black Olive Tapenade & Sauce Vierge",
    category: "Main Course",
    image: "/images/blog/rouget-tapenade-sauce-vierge.webp",
    fallbackImg: "/images/blog/rouget-tapenade-sauce-vierge.jpg",
  },
  {
    slug: "coq-au-vin",
    title: "Coq au Vin de la Maison",
    category: "Main Course",
    image: "/images/blog/coq-au-vin.webp",
    fallbackImg: "/images/blog/coq-au-vin.jpg",
  },
  {
    slug: "boeuf-bourguignon",
    title: "Boeuf Bourguignon: Classic Red Wine Stew",
    category: "Main Course",
    image: "/images/blog/boeuf-bourguignon.webp",
    fallbackImg: "/images/blog/boeuf-bourguignon.jpg",
  },
  {
    slug: "gratin-dauphinois",
    title: "Gratin Dauphinois: Classic Potato Gratin",
    category: "Side Dish",
    image: "/images/blog/gratin.webp",
    fallbackImg: "/images/blog/gratin.jpg",
  },
  {
    slug: "chilled-tomato-soup",
    title: "Lysielle's Chilled Tomato Soup with Avocado Coulis",
    category: "Appetizer",
    image: "/images/blog/chilled-tomato-soup.webp",
    fallbackImg: "/images/blog/chilled-tomato-soup.jpg",
  },
  {
    slug: "lysielle-lavender-creme-brulee",
    title: "Lysielle's Lavender Crème Brûlée",
    category: "Dessert",
    image: "/images/blog/creme-brulee.webp",
    fallbackImg: "/images/blog/creme-brulee.jpg",
  },
  {
    slug: "lysielle-provencal-ratatouille",
    title: "Lysielle's Provençal Ratatouille",
    category: "Side Dish",
    image: "/images/blog/ratatouille.webp",
    fallbackImg: "/images/blog/ratatouille.jpg",
  },
  {
    slug: "lysielle-classic-quiche-lorraine",
    title: "Lysielle's Classic Quiche Lorraine",
    category: "Main Course",
    image: "/images/blog/quiche.webp",
    fallbackImg: "/images/blog/quiche.jpg",
  },
  {
    slug: "artisanal-black-olive-provencal-tapenade",
    title: "Artisanal Black Olive Provençal Tapenade",
    category: "Appetizer",
    image: "/images/blog/artisanal-black-olive-provencal-tapenade.webp",
    fallbackImg: "/images/blog/artisanal-black-olive-provencal-tapenade.png",
  },
] as const;

export function pickRelatedEntries(
  list: readonly RelatedEntry[],
  currentSlug: string | undefined,
  count = 3,
): RelatedEntry[] {
  const filtered = list.filter((entry) => entry.slug !== currentSlug);
  if (filtered.length <= count) return filtered;
  const idx = list.findIndex((entry) => entry.slug === currentSlug);
  const start = idx >= 0 ? idx % filtered.length : 0;
  const result: RelatedEntry[] = [];
  for (let i = 0; i < count; i++) {
    result.push(filtered[(start + i) % filtered.length]);
  }
  return result;
}
