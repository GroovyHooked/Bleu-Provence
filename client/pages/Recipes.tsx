import { useMemo, useEffect } from "preact/hooks";
import { BookOpen, UtensilsCrossed, Wine } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { RecipeCard } from "@/components/ui/RecipeCard";
import { recipesSchema } from "@/schemas/recipe-schema";

type RecipeCategory = "Main Course" | "Appetizer" | "Side Dish" | "Dessert";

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
  class?: string;
  category?: RecipeCategory;
  totalTime?: string;
  servings?: string;
}

const RECIPE_META_BY_SLUG: Record<
  string,
  { category: RecipeCategory; totalTime: string; servings: string }
> = {
  "rouget-black-olive-tapenade-sauce-vierge": {
    category: "Main Course",
    totalTime: "40 min",
    servings: "4 servings",
  },
  "coq-au-vin": {
    category: "Main Course",
    totalTime: "2h 20m",
    servings: "4–6 servings",
  },
  "boeuf-bourguignon": {
    category: "Main Course",
    totalTime: "3h 30m",
    servings: "6 servings",
  },
  "gratin-dauphinois": {
    category: "Side Dish",
    totalTime: "1h 10m",
    servings: "6 servings",
  },
  "chilled-tomato-soup": {
    category: "Appetizer",
    totalTime: "2h 20m",
    servings: "4 servings",
  },
  "lysielle-lavender-creme-brulee": {
    category: "Dessert",
    totalTime: "1h 10m",
    servings: "6 servings",
  },
  "lysielle-provencal-ratatouille": {
    category: "Side Dish",
    totalTime: "55 min",
    servings: "4 servings",
  },
  "lysielle-classic-quiche-lorraine": {
    category: "Main Course",
    totalTime: "1h 35m",
    servings: "6 servings",
  },
  "artisanal-black-olive-provencal-tapenade": {
    category: "Appetizer",
    totalTime: "15 min",
    servings: "4 servings",
  },
};

export default function Recipes() {
  const recipes = useMemo(() => {
    const recipeModules = import.meta.glob("/client/content/recipes/*.mdx", {
      eager: true,
    });

    return Object.entries(recipeModules)
      .map(([path, mod]: [string, any]) => {
        const slug = path.split("/").pop()?.replace(".mdx", "") || "";
        const extraMeta = RECIPE_META_BY_SLUG[slug];
        return {
          id: slug,
          slug,
          ...mod.frontmatter,
          ...(extraMeta ?? {}),
        } as Recipe;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, []);

  const featuredRecipe = recipes[0] ?? null;
  const jsonLd = useMemo(() => recipesSchema, []);

  useDocumentHead({
    title: "French & Provençal Recipes | Bleu Provence Naples",
    description:
      "Cook authentic French & Provençal recipes from Bleu Provence in Naples, FL—from Boeuf Bourguignon and Coq au Vin to Ratatouille, Tapenade, and Lavender Crème Brûlée.",
    canonical: "/recipes",
    jsonLd,
    ogImage: featuredRecipe?.fallbackImg || featuredRecipe?.image,
    ogImageAlt:
      featuredRecipe?.title ||
      "Authentic French & Provençal recipes from Bleu Provence in Naples, FL",
  });

  useEffect(() => {
    const scrollPos = sessionStorage.getItem("recipesScrollPos");
    if (scrollPos !== null) {
      requestAnimationFrame(() => {
        window.scrollTo(0, Number(scrollPos));
      });
    }
  }, []);

  useEffect(() => {
    return () => {
      if (!window.location.pathname.startsWith("/recipes")) {
        sessionStorage.setItem("recipesScrollPos", "0");
      } else {
        sessionStorage.setItem("recipesScrollPos", window.scrollY.toString());
      }
    };
  }, []);

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      {/* Editorial Light Hero */}
      <section
        aria-labelledby="recipes-hero-heading"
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
              From Our Provençal Kitchen
              <span
                className="hidden xs-sm:block h-px w-8 bg-brand-gold/80"
                aria-hidden="true"
              />
            </p>

            <h1
              id="recipes-hero-heading"
              className="mt-4 font-display text-4xl font-normal leading-[1.12] text-brand-navy text-balance md:text-5xl lg:text-[3.35rem]"
            >
              Authentic French &amp; Provençal{" "}
              <em className="italic">Recipes</em>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-[1.8] text-brand-navy/80 md:text-lg">
              Bring the warmth of Crayton Cove into your own kitchen. Explore
              cherished family recipes from Jacques and Lysielle Cariot
              alongside timeless bistro classics by Chef Gaspard
              Toulouppe—complete with step-by-step guidance and sommelier wine
              pairings.
            </p>

            {/* Editorial Highlights */}
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-medium uppercase tracking-[0.14em] text-brand-navy/70">
              <li className="inline-flex items-center gap-2">
                <BookOpen
                  className="h-3.5 w-3.5 text-brand-gold"
                  aria-hidden="true"
                />
                <span>{recipes.length} Curated Recipes</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <UtensilsCrossed
                  className="h-3.5 w-3.5 text-brand-gold"
                  aria-hidden="true"
                />
                <span>Step-by-Step Guides</span>
              </li>
              <li className="inline-flex items-center gap-2">
                <Wine
                  className="h-3.5 w-3.5 text-brand-gold"
                  aria-hidden="true"
                />
                <span>Sommelier Pairings</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Recipes Collection Grid */}
      <section
        id="recipes-collection"
        aria-labelledby="recipes-collection-heading"
        className="scroll-mt-24 pt-6 pb-16 md:pt-8 md:pb-24"
      >
        <div className="container mx-auto px-4">
          <h2 id="recipes-collection-heading" className="sr-only">
            All Bleu Provence Recipes
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe, index) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                loading={index < 3 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
              />
            ))}
          </div>
        </div>
      </section>

      <BackToTopButton />
    </PageLayout>
  );
}
