import { useMemo, useEffect, useState } from "preact/hooks";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { EventCard } from "@/components/ui/EventCard";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { RefreshCw } from "lucide-react";

interface CommonPost {
  title: string;
  excerpt: string;
  image: string;
  fallbackImg: string;
}

interface Article extends CommonPost {
  id: string;
  slug: string;
  date: string;
  author: string;
  type: "article";
}

interface Event extends CommonPost {
  id: string;
  slug: string;
  description: string;
  startDate: string;
  endDate: string;
  link: string;
  active: boolean;
  type: "event";
}

type Post = Article | Event;

export default function Blog() {
  useDocumentHead({
    title: "News & Events | Bleu Provence Naples",
    description:
      "Stay updated with the latest news, upcoming events, and culinary articles from Bleu Provence.",
    canonical: "/blog",
  });

  // Load local posts for dev environment or fallback
  const getLocalPosts = () => {
    const articleModules = import.meta.glob("/client/content/articles/*.mdx", {
      eager: true,
    });
    const eventModules = import.meta.glob("/client/content/events/*.mdx", {
      eager: true,
    });

    const localArticles = Object.entries(articleModules).map(
      ([path, mod]: [string, any]) => ({
        id: path.split("/").pop()?.replace(".mdx", "") || "",
        slug: path.split("/").pop()?.replace(".mdx", "") || "",
        ...mod.frontmatter,
        type: "article" as const,
      }),
    );

    const localEvents = Object.entries(eventModules).map(
      ([path, mod]: [string, any]) => ({
        id: path.split("/").pop()?.replace(".mdx", "") || "",
        slug: path.split("/").pop()?.replace(".mdx", "") || "",
        ...mod.frontmatter,
        type: "event" as const,
      }),
    );

    return [...localArticles, ...localEvents] as Post[];
  };

  const [posts, setPosts] = useState<Post[]>(() => {
    if (import.meta.env.DEV) {
      return getLocalPosts();
    }
    return [];
  });

  const isAdmin =
    typeof window !== "undefined" && localStorage.getItem("admin") === "true";

  useEffect(() => {
    const scrollPos = sessionStorage.getItem("blogScrollPos");
    if (scrollPos !== null) {
      requestAnimationFrame(() => {
        window.scrollTo(0, Number(scrollPos));
      });
    }
  }, []);

  useEffect(() => {
    // Fetch posts only in production (to avoid syntax errors from Vite serving TS files)
    if (!import.meta.env.DEV) {
      fetch("/api/blog-list")
        .then((res) => {
          if (!res.ok) throw new Error("API not ok");
          return res.json();
        })
        .then((data) => {
          if (Array.isArray(data)) {
            setPosts(data);
          }
        })
        .catch((err) => {
          console.error("Failed to fetch blog list:", err);
          if (posts.length === 0) {
            setPosts(getLocalPosts());
          }
        });
    }

    return () => {
      if (!window.location.pathname.startsWith("/blog")) {
        sessionStorage.setItem("blogScrollPos", "0");
      } else {
        sessionStorage.setItem("blogScrollPos", window.scrollY.toString());
      }
    };
  }, []);

  const handlePurge = async () => {
    if (!confirm("Purge 'blog-all' cache?")) return;
    try {
      const res = await fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag: "blog-all" }),
      });
      const json = await res.json();
      if (json.success) {
        alert("Purged 'blog-all' tag successfully!");
        // Refresh
        const r = await fetch("/api/blog-list?t=" + Date.now());
        setPosts(await r.json());
      } else {
        alert("Purge failed: " + JSON.stringify(json));
      }
    } catch (e) {
      alert("Error purging: " + e);
    }
  };

  const activeEvents = useMemo(() => {
    const now = new Date();
    return posts
      .filter((p): p is Event => p.type === "event")
      .filter((event) => {
        const endDate = new Date(event.endDate);
        return event.active && endDate >= now;
      })
      .sort(
        (a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime(),
      );
  }, [posts]);

  const articles = useMemo(() => {
    return posts
      .filter((p): p is Article => p.type === "article")
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [posts]);

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4">
          <Reveal className="mx-auto max-w-3xl text-center mb-16">
            <p className="font-architects text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
              Stay Connected
            </p>
            <h1 className="mt-4 font-display font-semibold text-4xl text-brand-navy md:text-5xl">
              News & Events
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-brand-navy/80">
              Discover our latest culinary creations, upcoming wine tastings,
              and special events.
            </p>
          </Reveal>

          {/* Events Section */}
          {activeEvents.length > 0 && (
            <div className="mb-20">
              <Reveal>
                <h2 className="mb-8 font-display text-2xl font-semibold text-brand-navy border-b border-brand-gold/20 pb-4">
                  Current & Upcoming Events
                </h2>
              </Reveal>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {activeEvents.map((event, index) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding={index === 0 ? "async" : "auto"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Articles Section */}
          <div>
            <Reveal>
              <h2 className="mb-8 font-display text-2xl font-semibold text-brand-navy border-b border-brand-gold/20 pb-4">
                Latest Articles
              </h2>
            </Reveal>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Admin Purge */}
      {isAdmin && (
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={handlePurge}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-red-700 transition"
          >
            <RefreshCw className="h-4 w-4" /> Purge Blog
          </button>
        </div>
      )}

      <BackToTopButton />
    </PageLayout>
  );
}
