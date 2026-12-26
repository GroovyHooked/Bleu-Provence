import { useMemo, useEffect } from "preact/hooks";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { RecipeCard } from "@/components/ui/RecipeCard";
import { recipesSchema } from "@/schemas/recipe-schema";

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
    const jsonLd = useMemo(() => recipesSchema, [])
    useDocumentHead({
        title: "Recipes | Bleu Provence Naples",
        description: "Explore our exclusive Provençal recipes, culinary tips, and signature dishes from Bleu Provence.",
        canonical: "/recipes",
        jsonLd
    });

    useEffect(() => {
      const scrollPos = sessionStorage.getItem('recipesScrollPos');
      if (scrollPos !== null) {
        requestAnimationFrame(() => {
          window.scrollTo(0, Number(scrollPos));
        });
      }
    }, []);

    useEffect(() => {
      return () => {
        if (!window.location.pathname.startsWith('/recipes')) {
          sessionStorage.setItem('recipesScrollPos', '0');
        } else {
          sessionStorage.setItem('recipesScrollPos', window.scrollY.toString());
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
              <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
                <span className="h-px w-8 bg-brand-gold/80" aria-hidden="true" />
                Explore Our Kitchen
                <span className="h-px w-8 bg-brand-gold/80" aria-hidden="true" />
              </p>
              <h1 className="mt-4 font-display font-normal text-4xl leading-[1.16] text-brand-navy md:text-5xl">
                Recipes
              </h1>
              <p className="mt-5 text-[17px] leading-[1.8] text-brand-navy/80">
                Discover our exclusive Provençal recipes, culinary tips, and signature dishes.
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
