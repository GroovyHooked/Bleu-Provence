import { useState, useEffect, useMemo } from "preact/hooks";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { PageLayout } from "@/components/layout/PageLayout";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { useUmami } from "@/hooks/useUmami";
import {
  getCachedRecipePost,
  preloadRecipePost,
  type MdxPostModule,
} from "@/lib/content";
import * as recipesSchema from "@/schemas/recipes-schema";
import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  authors,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "@/schemas/schema-constants";

interface CommonPost {
  title: string;
  excerpt: string;
  image: string;
  fallbackImg: string;
}

interface Recipe extends CommonPost {
  date: string;
  author: string;
  class: string;
  isArticle: boolean;
}

type Post = Recipe;

const {
  tapenadeSchema,
  quicheSchema,
  ratatouilleSchema,
  lavenderCremeBruleeSchema,
  chilledTomatoSoupSchema,
  gratinDauphinoisSchema,
  boeufBourguignonSchema,
  coqAuVinSchema,
  rougetTapenadeSauceViergeSchema,
} = recipesSchema;

const storedSchemas: Record<string, Record<string, any>> = {
  "artisanal-black-olive-provencal-tapenade": tapenadeSchema,
  "lysielle-classic-quiche-lorraine": quicheSchema,
  "lysielle-provencal-ratatouille": ratatouilleSchema,
  "lysielle-lavender-creme-brulee": lavenderCremeBruleeSchema,
  "chilled-tomato-soup": chilledTomatoSoupSchema,
  "gratin-dauphinois": gratinDauphinoisSchema,
  "boeuf-bourguignon": boeufBourguignonSchema,
  "coq-au-vin": coqAuVinSchema,
  "rouget-black-olive-tapenade-sauce-vierge": rougetTapenadeSauceViergeSchema,
};

function buildFallbackRecipeSchema(slug: string, meta: Post): Record<string, any> {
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

function formatRecipeDate(dateStr?: string): string {
  if (!dateStr) return "";
  const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...(isDateOnly ? { timeZone: "UTC" } : {}),
  });
}

export default function RecipePost() {
  const { trackEvent } = useUmami();
  const { slug } = useParams();

  const initialMod = getCachedRecipePost(slug);
  const [postState, setPostState] = useState<{
    slug: string | undefined;
    mod: MdxPostModule | null;
    loading: boolean;
    error: boolean;
  }>(() => ({
    slug,
    mod: initialMod ?? null,
    loading: initialMod === undefined,
    error: initialMod === null,
  }));

  useEffect(() => {
    let cancelled = false;
    if (!slug) return;

    const cached = getCachedRecipePost(slug);
    if (cached !== undefined) {
      setPostState({
        slug,
        mod: cached,
        loading: false,
        error: cached === null,
      });
      return;
    }

    setPostState({ slug, mod: null, loading: true, error: false });

    preloadRecipePost(slug)
      .then((mod) => {
        if (cancelled) return;
        setPostState({
          slug,
          mod,
          loading: false,
          error: mod === null,
        });
      })
      .catch((e) => {
        if (cancelled) return;
        console.error("Error loading recipe:", e);
        setPostState({ slug, mod: null, loading: false, error: true });
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const activeMod =
    postState.slug === slug ? postState.mod : (getCachedRecipePost(slug) ?? null);
  const loading =
    postState.slug === slug
      ? postState.loading
      : getCachedRecipePost(slug) === undefined;
  const error =
    postState.slug === slug
      ? postState.error
      : getCachedRecipePost(slug) === null;

  const Content = activeMod?.default ?? null;
  const meta = (activeMod?.frontmatter as Post | undefined) ?? null;

  const schema = useMemo(() => {
    if (!slug) return null;
    if (storedSchemas[slug]) return storedSchemas[slug];
    if (meta) return buildFallbackRecipeSchema(slug, meta);
    return null;
  }, [slug, meta]);

  useDocumentHead({
    title: meta ? `${meta.title} | Bleu Provence` : "Recipes | Bleu Provence",
    description:
      meta?.excerpt ||
      "Explore our exclusive Provençal recipes, culinary tips, and signature dishes from Bleu Provence.",
    canonical: slug ? `/recipes/${slug}` : "/recipes",
    jsonLd: schema,
    ogType: "article",
    ogImage: meta?.fallbackImg || meta?.image,
    ogImageAlt: meta?.title,
  });

  if (loading) {
    return (
      <PageLayout mainClassName="bg-brand-cream/70">
        <article className="pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="h-4 w-32 bg-brand-navy/10 rounded mb-8 animate-pulse" />
            <div className="h-[240px] overflow-hidden rounded-2xl bg-brand-navy/10 mb-10 animate-pulse" />
            <div className="flex gap-6 mb-6">
              <div className="h-4 w-24 bg-brand-navy/10 rounded animate-pulse" />
              <div className="h-4 w-20 bg-brand-navy/10 rounded animate-pulse" />
            </div>
            <div className="h-12 md:h-14 w-3/4 bg-brand-navy/10 rounded mb-8 animate-pulse" />
            <div className="space-y-4">
              <div className="h-4 w-full bg-brand-navy/10 rounded animate-pulse" />
              <div className="h-4 w-5/6 bg-brand-navy/10 rounded animate-pulse" />
              <div className="h-4 w-4/5 bg-brand-navy/10 rounded animate-pulse" />
              <div className="h-4 w-full bg-brand-navy/10 rounded animate-pulse" />
              <div className="h-4 w-3/4 bg-brand-navy/10 rounded animate-pulse" />
            </div>
          </div>
        </article>
      </PageLayout>
    );
  }

  if (error || !meta || !Content) {
    return <Navigate to="/recipes" replace />;
  }

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      <article className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <Link
              to="/recipes"
              onClick={() => trackEvent("recipes_click_back_to_list")}
              className="inline-flex items-center gap-2 text-base font-semibold text-brand-navy/60 hover:text-brand-gold transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Recipes
            </Link>

            <div className="h-[240px] overflow-hidden rounded-2xl shadow-lg mb-10">
              <ImageOptimized
                src={meta.image}
                fallbackSrc={meta.fallbackImg}
                alt={meta.title}
                title={meta.title}
                style={{
                  objectPosition: meta.class,
                }}
                className={cn("h-full w-full object-cover object-bottom")}
                loading="eager"
                decoding="async"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                width={1200}
                height={514}
                fetchPriority="high"
              />
            </div>

            <div className="flex flex-wrap gap-6 text-base font-medium text-brand-navy/60 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-brand-gold" />
                {formatRecipeDate((meta as Recipe).date)}
              </div>

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-brand-gold" />
                {(meta as Recipe).author}
              </div>
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-navy mb-8 leading-tight">
              {meta.title}
            </h1>
          </div>

          <div
            className="prose prose-lg prose-headings:font-display prose-headings:text-brand-navy prose-p:text-brand-navy/80 prose-a:text-brand-gold hover:prose-a:text-brand-navy max-w-none"
            onClick={(e) => {
              const target = e.target as HTMLElement;
              const link = target.closest("a");
              if (link) {
                const isExternalLink = link.getAttribute("target") === "_blank";
                const linkAttrStr = isExternalLink ? "external" : "internal";

                trackEvent(`blog_click_${linkAttrStr}_link`, {
                  text: link.innerText,
                  href: link.getAttribute("href"),
                });
              }
            }}
          >
            <Content />
          </div>
        </div>
      </article>
      <BackToTopButton />
    </PageLayout>
  );
}
