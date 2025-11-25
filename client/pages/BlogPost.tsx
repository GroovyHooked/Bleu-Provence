import { useMemo } from "preact/compat";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import blogData from "@/data/blog-content.json";

interface CommonPost {
  title: string;
  excerpt: string;
  content: string;
  image: string;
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

type Post = Article | Event;

export default function BlogPost() {

    const { slug } = useParams();
    console.log("Current slug:", slug);

  const article = useMemo<Post | undefined>(() => {
    return (blogData.articles as Article[] | undefined)?.find((a: Article) => a.slug === slug) ||
           (blogData.events as Event[] | undefined)?.find((e: Event) => e.slug === slug);
  }, [slug]);

  useDocumentHead({
    title: article ? `${article.title} | Bleu Provence` : "Article Not Found",
    description: article?.excerpt || "Article not found",
    keywords: article
      ? `${article.title}, Bleu Provence blog, culinary news`
      : "Bleu Provence, blog",
  });

    if (!article) {
      console.log("Article not found");
    return <Navigate to="/blog" replace />;
  }

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      <article className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <Reveal className="mb-8">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-navy/60 hover:text-brand-gold transition-colors mb-8"
            >
              <ArrowLeft className="h-4 w-4" /> Back to News & Events
            </Link>

            <div className="aspect-[21/9] overflow-hidden rounded-2xl shadow-lg mb-10">
              <ImageOptimized
                src={article.image}
                alt={article.title}
                className="h-full w-full object-cover"
                width={1200}
                height={514}
                fetchPriority="high"
              />
            </div>

            <div className="flex flex-wrap gap-6 text-sm font-medium text-brand-navy/60 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-brand-gold" />
                {(() => {
                  const isArticle = 'author' in article!;
                  const dateStr = isArticle ? (article as Article).date : (article as Event).startDate;
                  return new Date(dateStr).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  });
                })()}
              </div>
              {'author' in article! && (
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-brand-gold" />
                  {(article as Article).author}
                </div>
              )}
            </div>

            <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-navy mb-8 leading-tight">
              {article.title}
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <div
              className="prose prose-lg prose-headings:font-display prose-headings:text-brand-navy prose-p:text-brand-navy/80 prose-a:text-brand-gold hover:prose-a:text-brand-navy max-w-none"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </Reveal>
        </div>
      </article>
    </PageLayout>
  );
}
