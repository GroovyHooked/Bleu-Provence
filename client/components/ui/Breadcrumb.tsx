import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  tone?: "light" | "dark";
}

export function Breadcrumb({
  items,
  className,
  tone = "light",
}: BreadcrumbProps) {
  const isDark = tone === "dark";

  return (
    <nav aria-label="Breadcrumb" className={cn("mb-6", className)}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em]",
          isDark ? "text-brand-cream/75" : "text-brand-navy/65",
        )}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <ChevronRight
                  className={cn(
                    "h-3.5 w-3.5 shrink-0",
                    isDark ? "text-brand-gold/80" : "text-brand-gold",
                  )}
                  aria-hidden="true"
                />
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={cn(
                    "transition-colors",
                    isDark
                      ? "text-brand-cream/80 hover:text-brand-gold"
                      : "text-brand-navy/70 hover:text-bleuProvence-goldAccessible",
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={cn(
                    "line-clamp-1",
                    isDark ? "text-brand-gold" : "text-brand-navy",
                  )}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
