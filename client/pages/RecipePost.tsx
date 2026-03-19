import { useState, useEffect, useMemo } from "preact/hooks";
import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { cn, removeContextFromSchema } from "@/lib/utils";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { PageLayout } from "@/components/layout/PageLayout";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { useUmami } from "@/hooks/useUmami";
import * as recipesSchema from "@/constants/recipes-schema";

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

type Post = Recipe 

const { tapenadeSchema, quicheSchema, ratatouilleSchema } = recipesSchema;

const storedSchemas = {
  "artisanal-black-olive-provencal-tapenade": tapenadeSchema,
  "lysielle-classic-quiche-lorraine": quicheSchema,
  "lysielle-provencal-ratatouille": ratatouilleSchema,
};

export default function RecipePost() {
  const { trackEvent } = useUmami();

  const { slug } = useParams();
  const [Content, setContent] = useState<any>(null);
  const [meta, setMeta] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadContent = async () => {
      if (!slug) return;
      setLoading(true);
      setError(false);

      try {
        const recipes = import.meta.glob('/client/content/recipes/*.mdx');
        const recipePath = `/client/content/recipes/${slug}.mdx`;

        let loader = recipes[recipePath];

        if (loader) {
          const mod: any = await loader();
          setContent(() => mod.default);
          setMeta(mod.frontmatter);
        } else {
          setError(true);
        }
      } catch (e) {
        console.error("Error loading recipe:", e);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadContent();
  }, [slug]);

  const schemas = useMemo(() => {
    if (!meta || !slug) return null;

    const breadcrumbSchema = {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": window.location.origin
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Recipes",
          "item": `${window.location.origin}/recipes`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": meta.title,
          "item": `${window.location.origin}/recipes/${slug}`
        }
      ]
    };

    let recipeSchema = null;
    for (const key in storedSchemas) {
      if (slug.includes(key)) {
        recipeSchema = storedSchemas[key as keyof typeof storedSchemas];
      }
    }

    const graph = [breadcrumbSchema, recipeSchema ? removeContextFromSchema(recipeSchema) : null].filter(Boolean);

    return {
      "@context": "https://schema.org",
      "@graph": graph
    };
  }, [meta, slug]);

  useDocumentHead({
    title: meta ? `${meta.title} | Bleu Provence` : "Loading...",
    description: meta?.excerpt || "Loading...",
    canonical: `/recipes/${slug}`,
    jsonLd: schemas,
  });
  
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

  if (error || !meta || !Content) {
    console.log("Article not found");
    return <Navigate to="/blog" replace />;
  }

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      <article className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-8">
            <Link
              to="/recipes"
              onClick={() => trackEvent('recipes_click_back_to_list')}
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
                className={cn(
                  "h-full w-full object-cover object-bottom"
                )}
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
                  const dateStr = (meta as Recipe).date
                  return new Date(dateStr).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  });
                })()}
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
              console.log(e);
              
              const target = e.target as HTMLElement;
              const link = target.closest('a');
              if (link) {
                const isExternalLink = link.getAttribute('target') === '_blank';
                const linkAttrStr = isExternalLink ? 'external' : 'internal';
                
                trackEvent(`blog_click_${linkAttrStr}_link`, {
                  text: link.innerText,
                  href: link.getAttribute('href') 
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
