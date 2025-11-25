import { Link } from "react-router-dom";
import { Clock, User } from "lucide-react";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
    article: {
        id: string;
        slug: string;
        title: string;
        excerpt: string;
        date: string;
        image: string;
        author: string;
    };
    className?: string;
}

export function ArticleCard({ article, className }: ArticleCardProps) {
    return (
        <Reveal className={cn("group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-all hover:shadow-md border border-brand-gold/10", className)}>
            <Link to={`/blog/${article.slug}`} className="aspect-[3/2] overflow-hidden block">
                <ImageOptimized
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    width={600}
                    height={400}
                />
            </Link>
            <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-4 text-xs text-brand-navy/60">
                    <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(article.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}
                    </div>
                    <div className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {article.author}
                    </div>
                </div>
                <Link to={`/blog/${article.slug}`}>
                    <h3 className="mb-3 font-display text-xl font-bold text-brand-navy transition-colors group-hover:text-brand-gold">
                        {article.title}
                    </h3>
                </Link>
                <p className="mb-6 line-clamp-3 flex-1 text-sm leading-relaxed text-brand-navy/70">
                    {article.excerpt}
                </p>
                <Link
                    to={`/blog/${article.slug}`}
                    className="mt-auto inline-flex items-center text-sm font-semibold text-brand-gold transition-colors hover:text-brand-navy"
                >
                    Read Article
                </Link>
            </div>
        </Reveal>
    );
}
