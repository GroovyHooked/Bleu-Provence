import { useMemo, useEffect } from "preact/hooks";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { RecipeCard } from "@/components/ui/RecipeCard";

interface CommonPost {
    title: string;
    excerpt: string;
    image: string;
    fallbackImg: string;
}

interface Recipe extends CommonPost {
    id: string;
    slug: string;
    date: string;
    author: string;
}

export default function Recipes() {
    useDocumentHead({
        title: "News & Events | Bleu Provence Naples",
        description: "Stay updated with the latest news, upcoming events, and culinary articles from Bleu Provence.",
        canonical: "/blog"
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

    const recipes = useMemo(() => {
        const recipeModules = import.meta.glob(
          "/client/content/recipes/*.mdx",
          { eager: true },
        );

        return Object.entries(recipeModules)
          .map(([path, mod]: [string, any]) => {
            const slug = path.split("/").pop()?.replace(".mdx", "") || "";
            return {
              id: slug,
              slug,
              ...mod.frontmatter,
            } as Recipe;
          })
          .sort(
            (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
          );
    }, []);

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
                    
            <div>
              <Reveal>
                <h2 className="mb-8 font-display text-2xl font-semibold text-brand-navy border-b border-brand-gold/20 pb-4">
                  Bleu Provence's Recipes
                </h2>
              </Reveal>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {recipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          </div>
        </section>
        <BackToTopButton />
      </PageLayout>
    );
}
