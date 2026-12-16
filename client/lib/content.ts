import type { ComponentType } from "preact";

export interface MdxPostModule {
  default: ComponentType<any>;
  frontmatter: Record<string, any>;
}

const articleLoaders = import.meta.glob<MdxPostModule>(
  "/client/content/articles/*.mdx",
);
const eventLoaders = import.meta.glob<MdxPostModule>(
  "/client/content/events/*.mdx",
);
const recipeLoaders = import.meta.glob<MdxPostModule>(
  "/client/content/recipes/*.mdx",
);

const blogCache = new Map<string, MdxPostModule | null>();
const recipeCache = new Map<string, MdxPostModule | null>();

function extractSlugs(loaders: Record<string, unknown>): string[] {
  return Object.keys(loaders)
    .map((filePath) => filePath.split("/").pop()?.replace(/\.mdx$/, "") || "")
    .filter(Boolean)
    .sort();
}

export function getAllArticleSlugs(): string[] {
  return extractSlugs(articleLoaders);
}

export function getAllEventSlugs(): string[] {
  return extractSlugs(eventLoaders);
}

export function getAllBlogSlugs(): string[] {
  return Array.from(new Set([...getAllArticleSlugs(), ...getAllEventSlugs()])).sort();
}

export function getAllRecipeSlugs(): string[] {
  return extractSlugs(recipeLoaders);
}

export function getCachedBlogPost(slug?: string): MdxPostModule | null | undefined {
  if (!slug) return undefined;
  return blogCache.get(slug);
}

export function getCachedRecipePost(slug?: string): MdxPostModule | null | undefined {
  if (!slug) return undefined;
  return recipeCache.get(slug);
}

export async function preloadBlogPost(slug: string): Promise<MdxPostModule | null> {
  if (blogCache.has(slug)) {
    return blogCache.get(slug) ?? null;
  }

  const loader =
    articleLoaders[`/client/content/articles/${slug}.mdx`] ??
    eventLoaders[`/client/content/events/${slug}.mdx`];

  if (!loader) {
    blogCache.set(slug, null);
    return null;
  }

  const mod = await loader();
  blogCache.set(slug, mod);
  return mod;
}

export async function preloadRecipePost(slug: string): Promise<MdxPostModule | null> {
  if (recipeCache.has(slug)) {
    return recipeCache.get(slug) ?? null;
  }

  const loader = recipeLoaders[`/client/content/recipes/${slug}.mdx`];

  if (!loader) {
    recipeCache.set(slug, null);
    return null;
  }

  const mod = await loader();
  recipeCache.set(slug, mod);
  return mod;
}
