import { Link } from "react-router-dom";
import { Clock, User } from "lucide-react";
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
        "group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-md border border-brand-gold/10",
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
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          width={600}
          height={400}
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-4 text-sm text-brand-navy/60">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {new Date(recipe.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <div className="flex items-center gap-1">
            <User className="h-3 w-3" />
            {recipe.author}
          </div>
        </div>
        <Link
          to={`/recipes/${recipe.slug}`}
          onClick={() =>
            trackEvent("recipes_click_recipe", { recipe_title: recipe.title })
          }
        >
          <h3 className="mb-3 font-display text-xl font-bold text-brand-navy transition-colors group-hover:text-brand-gold">
            {recipe.title}
          </h3>
        </Link>
        <p className="mb-6 line-clamp-3 flex-1 text-base leading-relaxed text-brand-navy/70">
          {recipe.excerpt}
        </p>
        <Link
          to={`/recipes/${recipe.slug}`}
          onClick={() =>
            trackEvent("recipes_click_recipe", { recipe_title: recipe.title })
          }
          className="mt-auto inline-flex items-center text-base font-semibold text-brand-gold transition-colors hover:text-brand-navy"
        >
          Read Recipe
        </Link>
      </div>
    </Reveal>
  );
}
