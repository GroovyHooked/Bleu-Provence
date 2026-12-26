import { useMemo, useEffect } from "preact/hooks";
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
  const jsonLd = useMemo(() => blogSchema, []);
    useDocumentHead({
        title: "News & Events | Bleu Provence Naples",
        description: "Stay updated with the latest news, upcoming events, and culinary articles from Bleu Provence.",
        canonical: "/blog",
        jsonLd,
    });

    useEffect(() => {
      const scrollPos = sessionStorage.getItem('blogScrollPos');
      if (scrollPos !== null) {
        requestAnimationFrame(() => {
          window.scrollTo(0, Number(scrollPos));
        });
      }
    }, []);

    useEffect(() => {
      return () => {
        if (!window.location.pathname.startsWith('/blog')) {
          sessionStorage.setItem('blogScrollPos', '0');
        } else {
          sessionStorage.setItem('blogScrollPos', window.scrollY.toString());
        }
      };
    }, []);

    const activeEvents = useMemo(() => {
        const eventModules = import.meta.glob('/client/content/events/*.mdx', { eager: true });
        const now = new Date();

        return Object.entries(eventModules)
            .map(([path, mod]: [string, any]) => {
                const slug = path.split('/').pop()?.replace('.mdx', '') || '';
                return {
                    id: slug,
                    slug,
                    ...mod.frontmatter
                } as Event;
            })
            .filter((event) => {
                const endDate = new Date(event.endDate);
                return event.active && endDate >= now;
            })
            .sort((a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime());
    }, []);

    const articles = useMemo(() => {
        const articleModules = import.meta.glob('/client/content/articles/*.mdx', { eager: true });

        return Object.entries(articleModules)
            .map(([path, mod]: [string, any]) => {
                const slug = path.split('/').pop()?.replace('.mdx', '') || '';
                return {
                    id: slug,
                    slug,
                    ...mod.frontmatter
                } as Article;
            })
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, []);

    return (
      <PageLayout mainClassName="bg-brand-cream/70">
        <section className="pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="container mx-auto px-4">
            <Reveal className="mx-auto max-w-3xl text-center mb-16">
              <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
                <span className="h-px w-8 bg-brand-gold/80" aria-hidden="true" />
                Stay Connected
                <span className="h-px w-8 bg-brand-gold/80" aria-hidden="true" />
              </p>
              <h1 className="mt-4 font-display font-normal text-4xl leading-[1.16] text-brand-navy md:text-5xl">
                News &amp; Events
              </h1>
              <p className="mt-5 text-[17px] leading-[1.8] text-brand-navy/80">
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
        <BackToTopButton />
      </PageLayout>
    );
}
