import { Link } from "react-router-dom";
import { ArrowRight, Clock, User } from "lucide-react";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useUmami } from "@/hooks/useUmami";

interface RecipeCardProps {
  recipe: {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    fallbackImg: string;
    author: string;
    class?: string;
    category?: string;
    totalTime?: string;
  };
  className?: string;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
}

export function RecipeCard({
  recipe,
  className,
  loading = "lazy",
  decoding = "async",
  fetchPriority = "auto",
}: RecipeCardProps) {
  const { trackEvent } = useUmami();

  return (
    <Reveal
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl bg-white/90 shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial-hover border border-brand-gold/20 hover:border-brand-gold/45",
        className,
      )}
    >
      <Link
        to={`/recipes/${recipe.slug}`}
        onClick={() =>
          trackEvent("recipes_click_recipe", { recipe_title: recipe.title })
        }
        className="aspect-[3/2] overflow-hidden block"
      >
        <ImageOptimized
          src={recipe.image}
          fallbackSrc={recipe.fallbackImg}
          alt={recipe.title}
          title={recipe.title}
          style={recipe.class ? { objectPosition: recipe.class } : undefined}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          width={600}
          height={400}
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs uppercase tracking-[0.12em] text-brand-navy/60">
          {recipe.category && (
            <span className="font-semibold text-bleuProvence-subtitle">
              {recipe.category}
            </span>
          )}
          {recipe.totalTime && (
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
              <span>{recipe.totalTime}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" />
            <span>{recipe.author}</span>
          </div>
        </div>
        <Link
          to={`/recipes/${recipe.slug}`}
          onClick={() =>
            trackEvent("recipes_click_recipe", { recipe_title: recipe.title })
          }
        >
          <h3 className="mb-3 font-display text-xl font-medium leading-snug text-brand-navy transition-colors group-hover:text-bleuProvence-goldAccessible">
            {recipe.title}
          </h3>
        </Link>
        <p className="mb-6 line-clamp-3 flex-1 text-[15px] leading-relaxed text-brand-navy/75">
          {recipe.excerpt}
        </p>
        <Link
          to={`/recipes/${recipe.slug}`}
          onClick={() =>
            trackEvent("recipes_click_recipe", { recipe_title: recipe.title })
          }
          className="mt-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-bleuProvence-goldAccessible transition-colors hover:text-brand-navy"
        >
          <span>Read Recipe</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}
