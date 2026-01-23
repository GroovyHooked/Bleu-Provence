import { useState, useEffect, useMemo } from "preact/hooks";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, User, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { PageLayout } from "@/components/layout/PageLayout";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { useUmami } from "@/hooks/useUmami";
import { useJsonLd } from "@/hooks/useJsonLd";
import { MDXRemote } from "next-mdx-remote";
import { buttonPrimary } from "@/constants/buttonStyles";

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

export default function BlogPost() {
  const { trackEvent } = useUmami();

  /* State Definition */
  const { slug } = useParams();
  const [postData, setPostData] = useState<{
    mdxSource?: any;
    localComponent?: any;
    frontmatter: Post;
    type: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const isAdmin =
    typeof window !== "undefined" && localStorage.getItem("admin") === "true";

  useEffect(() => {
    const loadContent = async () => {
      if (!slug) return;
      setLoading(true);
      setError(false);

      try {
        // Try fetching from API first (skip in dev to avoid source code fetch)
        if (import.meta.env.DEV) throw new Error("Skipping API in DEV");

        const res = await fetch(`/api/post?slug=${slug}`);
        if (res.ok) {
          const data = await res.json();
          setPostData(data);
          return;
        }
        throw new Error("API fallback");
      } catch (e) {
        // Fallback to local import (DEV mode or API error)
        try {
          const articles = import.meta.glob("/client/content/articles/*.mdx");
          const events = import.meta.glob("/client/content/events/*.mdx");

          const articlePath = `/client/content/articles/${slug}.mdx`;
          const eventPath = `/client/content/events/${slug}.mdx`;

          let loader = articles[articlePath];
          let type = "article";
          if (!loader) {
            loader = events[eventPath];
            type = "event";
          }

          if (loader) {
            const mod: any = await loader();
            setPostData({
              localComponent: mod.default,
              frontmatter: mod.frontmatter,
              type,
            });
          } else {
            setError(true);
          }
        } catch (localErr) {
          console.error("Error loading post locally:", localErr);
          setError(true);
        }
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, [slug]);

  const meta = postData?.frontmatter;

  useDocumentHead({
    title: meta ? `${meta.title} | Bleu Provence` : "Loading...",
    description: meta?.excerpt || "Loading...",
    canonical: `/blog/${slug}`,
  });

  const breadcrumbSchema = useMemo(() => {
    if (!meta || !slug) return null;

    return {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: window.location.origin,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "News & Events",
          item: `${window.location.origin}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: meta.title,
          item: `${window.location.origin}/blog/${slug}`,
        },
      ],
    };
  }, [meta, slug]);

  useJsonLd(breadcrumbSchema);

  const handlePurge = async () => {
    if (!postData || !slug) return;
    const tag = postData.type === "article" ? `blog-${slug}` : `events-${slug}`;
    if (!confirm(`Purge '${tag}' cache?`)) return;
    try {
      const res = await fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag }),
      });
      const json = await res.json();
      if (json.success) {
        alert(`Purged '${tag}' successfully!`);
        // Refresh
        const r = await fetch(`/api/post?slug=${slug}&t=${Date.now()}`);
        if (r.ok) {
          const data = await r.json();
          setPostData(data);
        }
      } else {
        alert("Purge failed: " + JSON.stringify(json));
      }
    } catch (e) {
      alert("Error purging: " + e);
    }
  };

  if (loading) {
    return (
      <PageLayout mainClassName="bg-brand-cream/70">
        <article className="pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="container mx-auto px-4 max-w-4xl">
            {/* Skeleton for back link */}
            <div className="h-4 w-32 bg-brand-navy/10 rounded mb-8 animate-pulse" />

            {/* Skeleton for image */}
            <div className="h-[240px] overflow-hidden rounded-2xl bg-brand-navy/10 mb-10 animate-pulse" />

            {/* Skeleton for metadata */}
            <div className="flex gap-6 mb-6">
              <div className="h-4 w-24 bg-brand-navy/10 rounded animate-pulse" />
              <div className="h-4 w-20 bg-brand-navy/10 rounded animate-pulse" />
            </div>

            {/* Skeleton for title */}
            <div className="h-12 md:h-14 w-3/4 bg-brand-navy/10 rounded mb-8 animate-pulse" />

            {/* Skeleton for content */}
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

  if (error || !meta || !postData) {
    console.log("Article not found");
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
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy/60 hover:text-brand-gold transition-colors mb-8"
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

            <div className="flex flex-wrap gap-6 text-sm font-medium text-brand-navy/60 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-brand-gold" />
                {(() => {
                  const isArticle =
                    "isArticle" in meta || postData.type === "article"; // Assuming backend returns type
                  // Fallback to check properties if type is distinct
                  const dateStr =
                    "date" in meta
                      ? (meta as Article).date
                      : (meta as Event).startDate;
                  return new Date(dateStr).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  });
                })()}
              </div>

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-brand-gold" />
                {"date" in meta
                  ? (meta as Article).author
                  : (meta as Event).author}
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
            {postData.localComponent ? (
              <postData.localComponent />
            ) : (
              <MDXRemote
                {...postData.mdxSource}
                components={{ Link }}
                scope={{ buttonPrimary }}
              />
            )}
          </div>
        </div>
      </article>

      {/* Admin Purge */}
      {isAdmin && (
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={handlePurge}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-red-700 transition"
          >
            <RefreshCw className="h-4 w-4" /> Purge Post
          </button>
        </div>
      )}

      <BackToTopButton />
    </PageLayout>
  );
}
