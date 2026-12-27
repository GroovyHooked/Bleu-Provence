import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useUmami } from "@/hooks/useUmami";

interface EventCardProps {
  event: {
    id: string;
    title: string;
    slug: string;
    description: string;
    startDate: string;
    endDate: string;
    image: string;
    fallbackImg: string;
    link: string;
    active: boolean;
  };
  className?: string;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
  fetchPriority?: "high" | "low" | "auto";
  isPast?: boolean;
}

export function EventCard({
  event,
  className,
  loading = "lazy",
  decoding = "async",
  fetchPriority = "auto",
  isPast = false,
}: EventCardProps) {
  const { trackEvent } = useUmami();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };
  
  return (
    <Reveal
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-brand-gold/20 bg-white/90 shadow-editorial transition-all duration-300 hover:-translate-y-1 hover:border-brand-gold/45 hover:shadow-editorial-hover",
        className,
      )}
    >
      <Link
        to={`/blog/${event.slug}`}
        onClick={() =>
          trackEvent("event_click_card", { event_name: event.title })
        }
        className={cn(
          "aspect-[3/2] overflow-hidden block",
          (event.id === "sizzle-dining-menus" ||
            event.id === "sizzle-dining-2026-menus") &&
            "border-b border-brand-gold/30",
        )}
      >
        <ImageOptimized
          src={event.image}
          fallbackSrc={event.fallbackImg}
          alt={event.title}
          title={event.title}
          className="h-full w-full object-cover object-bottom transition-transform duration-700 ease-out group-hover:scale-105"
          loading={loading}
          decoding={decoding}
          width={600}
          height={338}
          fetchPriority={fetchPriority}
        />
      </Link>
      <div
        className={cn(
          "absolute top-4 left-4 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm shadow-sm",
          isPast
            ? "bg-brand-navy/75 border-brand-cream/30 text-brand-cream/85"
            : "bg-brand-navy/90 border-brand-gold/50 text-brand-cream",
        )}
      >
        {isPast ? "Seasonal Archive" : "Event"}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-bleuProvence-goldAccessible">
          <Calendar className="h-3.5 w-3.5 text-brand-gold" />
          <span>
            {event.startDate === event.endDate
              ? formatDate(event.startDate)
              : `${formatDate(event.startDate)} – ${formatDate(event.endDate)}`}
          </span>
        </div>
        <Link
          to={`/blog/${event.slug}`}
          onClick={() =>
            trackEvent("event_click_card", { event_name: event.title })
          }
        >
          <h3 className="mb-2 font-display text-xl font-medium leading-snug text-brand-navy group-hover:text-bleuProvence-goldAccessible transition-colors">
            {event.title}
          </h3>
        </Link>
        <p className="mb-5 line-clamp-2 text-[15px] leading-relaxed text-brand-navy/75">
          {event.description}
        </p>
        <Link
          to={`/blog/${event.slug}`}
          onClick={() =>
            trackEvent("event_click_card", { event_name: event.title })
          }
          className="mt-auto inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-navy transition-colors hover:text-bleuProvence-goldAccessible"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </Reveal>
  );
}
