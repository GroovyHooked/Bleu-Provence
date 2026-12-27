import type { ComponentType } from "preact";
import {
  loadBlogSchemaForSlug,
  loadRecipeSchemaForSlug,
} from "@/schemas/post-schema-loader";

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
const blogSchemaCache = new Map<string, Record<string, any> | null>();
const recipeSchemaCache = new Map<string, Record<string, any> | null>();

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
  return Array.from(
    new Set([...getAllArticleSlugs(), ...getAllEventSlugs()]),
  ).sort();
}

export function getAllRecipeSlugs(): string[] {
  return extractSlugs(recipeLoaders);
}

export function getCachedBlogPost(
  slug?: string,
): MdxPostModule | null | undefined {
  if (!slug) return undefined;
  return blogCache.get(slug);
}

export function getCachedRecipePost(
  slug?: string,
): MdxPostModule | null | undefined {
  if (!slug) return undefined;
  return recipeCache.get(slug);
}

export function getCachedBlogSchema(
  slug?: string,
): Record<string, any> | null | undefined {
  if (!slug) return undefined;
  return blogSchemaCache.get(slug);
}

export function getCachedRecipeSchema(
  slug?: string,
): Record<string, any> | null | undefined {
  if (!slug) return undefined;
  return recipeSchemaCache.get(slug);
}

export async function preloadBlogPost(
  slug: string,
): Promise<MdxPostModule | null> {
  const needsPost = !blogCache.has(slug);
  const needsSchema = import.meta.env.SSR && !blogSchemaCache.has(slug);

  const postPromise = needsPost
    ? (async () => {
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
      })()
    : Promise.resolve(blogCache.get(slug) ?? null);

  const schemaPromise = needsSchema
    ? loadBlogSchemaForSlug(slug).then((schema) => {
        blogSchemaCache.set(slug, schema);
        return schema;
      })
    : Promise.resolve(blogSchemaCache.get(slug) ?? null);

  const [mod] = await Promise.all([postPromise, schemaPromise]);
  return mod;
}

export async function preloadRecipePost(
  slug: string,
): Promise<MdxPostModule | null> {
  const needsPost = !recipeCache.has(slug);
  const needsSchema = import.meta.env.SSR && !recipeSchemaCache.has(slug);

  const postPromise = needsPost
    ? (async () => {
        const loader = recipeLoaders[`/client/content/recipes/${slug}.mdx`];
        if (!loader) {
          recipeCache.set(slug, null);
          return null;
        }
        const mod = await loader();
        recipeCache.set(slug, mod);
        return mod;
      })()
    : Promise.resolve(recipeCache.get(slug) ?? null);

  const schemaPromise = needsSchema
    ? loadRecipeSchemaForSlug(slug).then((schema) => {
        recipeSchemaCache.set(slug, schema);
        return schema;
      })
    : Promise.resolve(recipeSchemaCache.get(slug) ?? null);

  const [mod] = await Promise.all([postPromise, schemaPromise]);
  return mod;
}

export async function ensureBlogSchemaLoaded(
  slug: string,
): Promise<Record<string, any> | null> {
  if (blogSchemaCache.has(slug)) {
    return blogSchemaCache.get(slug) ?? null;
  }
  const schema = await loadBlogSchemaForSlug(slug);
  blogSchemaCache.set(slug, schema);
  return schema;
}

export async function ensureRecipeSchemaLoaded(
  slug: string,
): Promise<Record<string, any> | null> {
  if (recipeSchemaCache.has(slug)) {
    return recipeSchemaCache.get(slug) ?? null;
  }
  const schema = await loadRecipeSchemaForSlug(slug);
  recipeSchemaCache.set(slug, schema);
  return schema;
}
