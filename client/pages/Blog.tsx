import { useMemo, useEffect } from "preact/hooks";
import { BookOpen, Calendar, Wine } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { EventCard } from "@/components/ui/EventCard";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { blogSchema } from "@/schemas/blog-schema";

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
}

interface Event extends CommonPost {
  id: string;
  slug: string;
  description: string;
  startDate: string;
  endDate: string;
  link: string;
  active: boolean;
}

export default function Blog() {
  const activeEvents = useMemo(() => {
    const eventModules = import.meta.glob("/client/content/events/*.mdx", {
      eager: true,
    });
    const now = new Date();

    return Object.entries(eventModules)
      .map(([path, mod]: [string, any]) => {
        const slug = path.split("/").pop()?.replace(".mdx", "") || "";
        return {
          id: slug,
          slug,
          ...mod.frontmatter,
        } as Event;
      })
      .filter((event) => {
        const endDate = new Date(event.endDate);
        return event.active && endDate >= now;
      })
      .sort(
        (a, b) =>
          new Date(a.endDate).getTime() - new Date(b.endDate).getTime(),
      );
  }, []);

  const articles = useMemo(() => {
    const articleModules = import.meta.glob("/client/content/articles/*.mdx", {
      eager: true,
    });

    return Object.entries(articleModules)
      .map(([path, mod]: [string, any]) => {
        const slug = path.split("/").pop()?.replace(".mdx", "") || "";
        return {
          id: slug,
          slug,
          ...mod.frontmatter,
        } as Article;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, []);

  const featuredEntry = activeEvents[0] ?? articles[0] ?? null;
  const jsonLd = useMemo(() => blogSchema, []);

  useDocumentHead({
    title: "News, Events & Culinary Journal | Bleu Provence Naples",
    description:
      "Explore upcoming events, seasonal holiday menus, wine tastings, and French culinary stories from Bleu Provence in Crayton Cove, Old Naples, FL.",
    canonical: "/blog",
    jsonLd,
    ogImage: featuredEntry?.fallbackImg || featuredEntry?.image,
    ogImageAlt:
      featuredEntry?.title ||
      "News, upcoming events, and French culinary stories from Bleu Provence in Naples, FL",
  });

  useEffect(() => {
    const scrollPos = sessionStorage.getItem("blogScrollPos");
    if (scrollPos !== null) {
      requestAnimationFrame(() => {
        window.scrollTo(0, Number(scrollPos));
      });
    }
  }, []);

  useEffect(() => {
    return () => {
      if (!window.location.pathname.startsWith("/blog")) {
        sessionStorage.setItem("blogScrollPos", "0");
      } else {
        sessionStorage.setItem("blogScrollPos", window.scrollY.toString());
      }
    };
  }, []);

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      {/* Editorial Light Hero */}
      <section
        aria-labelledby="blog-hero-heading"
        className="relative overflow-hidden bg-gradient-to-b from-brand-beige/65 via-brand-cream/85 to-brand-cream/40 pt-32 pb-12 md:pt-40 md:pb-16"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(184,134,11,0.08)_0%,transparent_70%)]"
          aria-hidden="true"
        />

        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
              <span
                className="hidden xs-sm:block h-px w-8 bg-brand-gold/80"
                aria-hidden="true"
              />
              Journal &amp; Gatherings
              <span
                className="hidden xs-sm:block h-px w-8 bg-brand-gold/80"
                aria-hidden="true"
              />
            </p>

            <h1
              id="blog-hero-heading"
              className="mt-4 font-display text-4xl font-normal leading-[1.12] text-brand-navy text-balance md:text-5xl lg:text-[3.35rem]"
            >
              News, Stories &amp; Seasonal <em className="italic">Events</em>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-[1.8] text-brand-navy/80 md:text-lg">
              Follow life at Bleu Provence in Old Naples. Discover upcoming
              holiday menus, wine tastings, and culinary stories from the Cariot
              family and Chef Gaspard Toulouppe—celebrating French heritage,
              cellar discoveries, and Crayton Cove gatherings.
            </p>

            {/* Editorial Highlights */}
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-medium uppercase tracking-[0.14em] text-brand-navy/70">
              <li className="inline-flex items-center gap-2">
                <Calendar
                  className="h-3.5 w-3.5 text-brand-gold"
                  aria-hidden="true"
                />
                <span>
                  {activeEvents.length > 0
                    ? `${activeEvents.length} Upcoming ${activeEvents.length === 1 ? "Event" : "Events"}`
                    : "Seasonal Gatherings"}
                </span>
              </li>
              <li className="inline-flex items-center gap-2">
                <BookOpen
                  className="h-3.5 w-3.5 text-brand-gold"
                  aria-hidden="true"
                />
                <span>{articles.length} Culinary Stories</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Wine
                  className="h-3.5 w-3.5 text-brand-gold"
                  aria-hidden="true"
                />
                <span>Wine &amp; Bistro Heritage</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Events & Articles Content */}
      <section className="pt-6 pb-16 md:pt-8 md:pb-24">
        <div className="container mx-auto px-4">
          {/* Events Section */}
          {activeEvents.length > 0 && (
            <div className="mb-20">
              <Reveal>
                <h2 className="mb-8 border-b border-brand-gold/20 pb-4 font-display text-2xl font-semibold text-brand-navy md:text-3xl">
                  Current &amp; Upcoming Events
                </h2>
              </Reveal>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {activeEvents.map((event, index) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    loading={index < 3 ? "eager" : "lazy"}
                    decoding="async"
                    fetchPriority={index === 0 ? "high" : "auto"}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Articles Section */}
          <div>
            {activeEvents.length > 0 ? (
              <Reveal>
                <h2 className="mb-8 border-b border-brand-gold/20 pb-4 font-display text-2xl font-semibold text-brand-navy md:text-3xl">
                  Latest Articles
                </h2>
              </Reveal>
            ) : (
              <h2 className="sr-only">Latest Articles</h2>
            )}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  loading={
                    activeEvents.length === 0 && index < 3 ? "eager" : "lazy"
                  }
                  fetchPriority={
                    activeEvents.length === 0 && index === 0 ? "high" : "auto"
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <BackToTopButton />
    </PageLayout>
  );
}
