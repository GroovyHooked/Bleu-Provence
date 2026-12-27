import { useState, useEffect, useMemo } from "preact/hooks";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { PageLayout } from "@/components/layout/PageLayout";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { useUmami } from "@/hooks/useUmami";
import {
  getCachedBlogPost,
  getCachedBlogSchema,
  preloadBlogPost,
  ensureBlogSchemaLoaded,
  type MdxPostModule,
} from "@/lib/content";
import {
  buildFallbackBlogSchema,
  extractPrimaryImageFromSchema,
} from "@/schemas/post-schema-loader";
import { RELATED_ARTICLES, pickRelatedEntries } from "@/data/related-content";
import NotFound from "@/pages/NotFound";

interface CommonPost {
  title: string;
  seoTitle?: string;
  excerpt: string;
  seoDescription?: string;
  image: string;
  fallbackImg: string;
  updatedAt?: string;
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

  const [loadedSchema, setLoadedSchema] = useState<{
    slug: string | undefined;
    schema: Record<string, any> | null | undefined;
  }>(() => ({
    slug,
    schema: getCachedBlogSchema(slug),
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
    } else {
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
    }

    // Lazily hydrate JSON-LD only when navigating client-side (SSR already
    // rendered the complete JSON-LD into <head> on initial page load).
    const cachedSchema = getCachedBlogSchema(slug);
    if (cachedSchema !== undefined) {
      setLoadedSchema({ slug, schema: cachedSchema });
    } else {
      const hasPrerenderedSchema =
        typeof document !== "undefined" &&
        Boolean(
          document.head
            .querySelector('script[type="application/ld+json"]')
            ?.textContent?.includes(`/blog/${slug}`),
        );

      if (!hasPrerenderedSchema) {
        ensureBlogSchemaLoaded(slug)
          .then((s) => {
            if (!cancelled) setLoadedSchema({ slug, schema: s });
          })
          .catch(() => {
            if (!cancelled) setLoadedSchema({ slug, schema: null });
          });
      }
    }

    return () => {
      cancelled = true;
    };
  }, [slug]);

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

  const activeSchema =
    loadedSchema.slug === slug ? loadedSchema.schema : getCachedBlogSchema(slug);

  const resolvedSchema = useMemo(() => {
    if (!slug || !meta) return undefined;
    if (activeSchema) return activeSchema;
    if (activeSchema === null) return buildFallbackBlogSchema(slug, meta);
    return undefined;
  }, [slug, meta, activeSchema]);

  const primarySchemaImage = useMemo(
    () => extractPrimaryImageFromSchema(resolvedSchema),
    [resolvedSchema],
  );

  const publishedDate = meta
    ? "isArticle" in meta
      ? (meta as Article).date
      : (meta as Event).startDate
    : undefined;

  const modifiedDate = meta?.updatedAt || publishedDate;
  const authorName = meta
    ? "date" in meta
      ? (meta as Article).author
      : (meta as Event).author
    : undefined;

  const pageTitle = meta
    ? meta.seoTitle || `${meta.title} | Bleu Provence`
    : "News & Events | Bleu Provence";
  const pageDescription =
    meta?.seoDescription ||
    meta?.excerpt ||
    "Stay updated with the latest news, upcoming events, and culinary articles from Bleu Provence.";

  const relatedArticles = useMemo(
    () => pickRelatedEntries(RELATED_ARTICLES, slug, 3),
    [slug],
  );

  useDocumentHead({
    title: pageTitle,
    description: pageDescription,
    canonical: slug && !error ? `/blog/${slug}` : null,
    robots: error ? "noindex, nofollow" : undefined,
    jsonLd: error ? null : resolvedSchema,
    ogType: "article",
    ogImage: primarySchemaImage?.url || meta?.fallbackImg || meta?.image,
    ogImageWidth: primarySchemaImage?.width,
    ogImageHeight: primarySchemaImage?.height,
    ogImageAlt: primarySchemaImage?.caption || meta?.title,
    articlePublishedTime: publishedDate,
    articleModifiedTime: modifiedDate,
    articleAuthor: authorName,
    lcpImage: meta?.image,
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
            </div>
          </div>
        </article>
      </PageLayout>
    );
  }

  if (error || !meta || !Content) {
    return <NotFound />;
  }

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      <article className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <Breadcrumb
              items={[
                { label: "Home", to: "/" },
                { label: "News & Events", to: "/blog" },
                { label: meta.title },
              ]}
            />

            <Link
              to="/blog"
              onClick={() => trackEvent("blog_click_back_to_list")}
              className="inline-flex items-center gap-2 text-base font-semibold text-brand-navy/60 hover:text-brand-gold transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" /> Back to News &amp; Events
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
                sizes="(max-width: 896px) 100vw, 896px"
                width={1200}
                height={514}
                fetchPriority="high"
              />
            </div>

            <div className="flex flex-wrap gap-6 text-base font-medium text-brand-navy/60 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-brand-gold" />
                {formatPostDate(publishedDate)}
              </div>

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-brand-gold" />
                {authorName}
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

          {/* Contextual Internal Linking & Related Stories */}
          <aside
            aria-labelledby="related-stories-heading"
            className="mt-16 border-t border-brand-gold/25 pt-12"
          >
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="font-architects text-xs font-semibold uppercase tracking-[0.22em] text-bleuProvence-subtitle">
                  Continue Exploring
                </p>
                <h2
                  id="related-stories-heading"
                  className="mt-1 font-display text-2xl font-semibold text-brand-navy"
                >
                  More Stories from Bleu Provence
                </h2>
              </div>
              <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-[0.14em]">
                <Link
                  to="/menu"
                  className="text-brand-navy underline decoration-brand-gold/60 underline-offset-4 hover:text-bleuProvence-goldAccessible"
                >
                  Dinner Menu
                </Link>
                <Link
                  to="/wine"
                  className="text-brand-navy underline decoration-brand-gold/60 underline-offset-4 hover:text-bleuProvence-goldAccessible"
                >
                  Wine Cellar
                </Link>
                <Link
                  to="/recipes"
                  className="text-brand-navy underline decoration-brand-gold/60 underline-offset-4 hover:text-bleuProvence-goldAccessible"
                >
                  Recipes
                </Link>
                <Link
                  to="/spaces"
                  className="text-brand-navy underline decoration-brand-gold/60 underline-offset-4 hover:text-bleuProvence-goldAccessible"
                >
                  Private Events
                </Link>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {relatedArticles.map((item) => (
                <Link
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-brand-gold/20 bg-white/85 shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold/45 hover:shadow-editorial-hover"
                >
                  <div className="aspect-[3/2] overflow-hidden">
                    <ImageOptimized
                      src={item.image}
                      fallbackSrc={item.fallbackImg}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      width={400}
                      height={267}
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-bleuProvence-subtitle">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-medium leading-snug text-brand-navy group-hover:text-bleuProvence-goldAccessible">
                      {item.title}
                    </h3>
                    <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-bleuProvence-goldAccessible">
                      Read more
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </article>
      <BackToTopButton />
    </PageLayout>
  );
}
