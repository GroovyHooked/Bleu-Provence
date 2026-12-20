import { useState, useEffect, useMemo } from "preact/hooks";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { PageLayout } from "@/components/layout/PageLayout";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { useUmami } from "@/hooks/useUmami";
import { getCachedBlogPost, preloadBlogPost, type MdxPostModule } from "@/lib/content";
import * as eventsSchema from "@/schemas/events-schema";
import * as articlesSchema from "@/schemas/articles-schema";
import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "@/schemas/schema-constants";

interface CommonPost {
  title: string;
  excerpt: string;
  image: string;
  fallbackImg: string;
}

interface Article extends CommonPost {
  date: string;
  author: string;
  class: string;
  isArticle: boolean;
}

interface Event extends CommonPost {
  description: string;
  startDate: string;
  endDate: string;
  link: string;
  active: boolean;
  class: string;
  author?: string;
}

type Post = Article | Event;

const {
  doverSoleSchema,
  happyHourSchema,
  earlyDiningSchema,
  beefWellingtonEventSchema,
  easterMenuSchema,
  mothersDay2026Schema,
  wagyuMondaySchema,
  freedomWatersEventSchema,
  christmasEve2026Schema,
  christmasEve2025Schema,
  electricViolinSarahBallSchema,
  fathersDay2026Schema,
  fromOurFamilyToYoursSchema,
  newYearsEve2026Schema,
  sizzleDining2026Schema,
  statesOfSummerSchema,
  valentinesDay2026Schema,
} = eventsSchema;
const {
  chefArticleSchema,
  sparklingWinesArticleSchema,
  frenchTermsArticleSchema,
  mediterraneanDietSchema,
  winePairingSchema,
  cariotFamilyHistorySchema,
  wineSpectatorGrandAwardSchema,
  fiveProvencalIngredientsSchema,
  meetChefGaspardSchema,
} = articlesSchema;

const storedSchemas: Record<string, Record<string, any>> = {
  // Events
  "dover-sole": doverSoleSchema,
  "happy-hour": happyHourSchema,
  "early-dining": earlyDiningSchema,
  "beef-wellington": beefWellingtonEventSchema,
  "wagyu-monday": wagyuMondaySchema,
  "easter-menu": easterMenuSchema,
  "mothers-day": mothersDay2026Schema,
  "bleu-provence-supports-freedom-waters-foundation": freedomWatersEventSchema,
  "christmas-eve-specials-2026": christmasEve2026Schema,
  "christmas-eves-specials": christmasEve2025Schema,
  "electric-violin-sarah-ball": electricViolinSarahBallSchema,
  "fathers-day": fathersDay2026Schema,
  "from-our-family-to-yours": fromOurFamilyToYoursSchema,
  "new-years-eve-specials": newYearsEve2026Schema,
  "sizzle-dining-2026-menus": sizzleDining2026Schema,
  "states-of-summer": statesOfSummerSchema,
  "valentines-day-specials": valentinesDay2026Schema,
  // Articles
  "the-three-pillars-of-our-cuisine": chefArticleSchema,
  "unique-sparkling-wines": sparklingWinesArticleSchema,
  "french-culinary-terms-bleu-provence": frenchTermsArticleSchema,
  "the-secrets-of-the-mediterranean-diet": mediterraneanDietSchema,
  "food-wine-pairing": winePairingSchema,
  "since-1999-cariot-family-bleu-provence-crayton-cove":
    cariotFamilyHistorySchema,
  "bleu-provence-receives-wine-spectators-grand-award":
    wineSpectatorGrandAwardSchema,
  "five-provencal-ingredients": fiveProvencalIngredientsSchema,
  "meet-chef-gaspard-toulouppe": meetChefGaspardSchema,
};

function buildFallbackBlogSchema(slug: string, meta: Post): Record<string, any> {
  const url = `${SITE_URL}/blog/${slug}`;
  const isArticle = "isArticle" in meta;
  const datePublished = isArticle
    ? (meta as Article).date
    : (meta as Event).startDate;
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

function formatPostDate(dateStr?: string): string {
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

export default function BlogPost() {
  const { trackEvent } = useUmami();
  const { slug } = useParams();

  const initialMod = getCachedBlogPost(slug);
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

    const cached = getCachedBlogPost(slug);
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

    preloadBlogPost(slug)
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
        console.error("Error loading post:", e);
        setPostState({ slug, mod: null, loading: false, error: true });
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Keep synchronous lookup authoritative when slug changes before effect runs
  const activeMod =
    postState.slug === slug ? postState.mod : (getCachedBlogPost(slug) ?? null);
  const loading =
    postState.slug === slug
      ? postState.loading
      : getCachedBlogPost(slug) === undefined;
  const error =
    postState.slug === slug ? postState.error : getCachedBlogPost(slug) === null;

  const Content = activeMod?.default ?? null;
  const meta = (activeMod?.frontmatter as Post | undefined) ?? null;

  const schema = useMemo(() => {
    if (!slug) return null;
    if (storedSchemas[slug]) return storedSchemas[slug];
    if (meta) return buildFallbackBlogSchema(slug, meta);
    return null;
  }, [slug, meta]);

  useDocumentHead({
    title: meta ? `${meta.title} | Bleu Provence` : "News & Events | Bleu Provence",
    description:
      meta?.excerpt ||
      "Stay updated with the latest news, upcoming events, and culinary articles from Bleu Provence.",
    canonical: slug ? `/blog/${slug}` : "/blog",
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
    return <Navigate to="/blog" replace />;
  }

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      <article className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <Link
              to="/blog"
              onClick={() => trackEvent("blog_click_back_to_list")}
              className="inline-flex items-center gap-2 text-base font-semibold text-brand-navy/60 hover:text-brand-gold transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" /> Back to News & Events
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
                {(() => {
                  const isArticle = "isArticle" in meta;
                  const dateStr = isArticle
                    ? (meta as Article).date
                    : (meta as Event).startDate;
                  return formatPostDate(dateStr);
                })()}
              </div>

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-brand-gold" />
                {"date" in meta
                  ? (meta as Article).author
                  : (meta as Event).author}
              </div>
            </div>

            <h1 className="font-display text-4xl md:text-4xl font-bold text-brand-navy mb-8 leading-tight">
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
                  articleOrEvent: slug,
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
