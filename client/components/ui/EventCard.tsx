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
}

export function EventCard({
  event,
  className,
  loading = "lazy",
  decoding = "async",
  fetchPriority = "auto",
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
        "group relative overflow-hidden rounded-xl bg-white shadow-md transition-all hover:shadow-xl",
        className,
      )}
    >
      <div className="aspect-[16/9] overflow-hidden">
        <Link
          to={`/blog/${event.slug}`}
          onClick={() => trackEvent('event_click_card', { event_name: event.title })}
          className="aspect-[3/2] overflow-hidden block"
        >
          <ImageOptimized
            src={event.image}
            fallbackSrc={event.fallbackImg}
            alt={event.title}
            title={event.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading={loading}
            decoding={decoding}
            width={600}
            height={338}
            fetchPriority={fetchPriority}
          />
        </Link>
        <div className="absolute top-4 left-4 rounded-full bg-brand-gold px-3 py-1 text-xs font-bold text-white shadow-sm">
          Event
        </div>
        {event.slug.includes('-2') && (
          <div className="absolute top-12 left-4 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white shadow-sm">
            New
          </div>
        )}
      </div>
      <div className="flex flex-col justify-between h-[45%] p-6">
        <div className="mb-3 flex items-center gap-2 text-base font-medium text-brand-gold">
          <Calendar className="h-4 w-4" />
          <span>
            {event.startDate === event.endDate
              ? formatDate(event.startDate)
              : `${formatDate(event.startDate)} - ${formatDate(event.endDate)}`}
          </span>
        </div>
        <Link to={`/blog/${event.slug}`} onClick={() => trackEvent('event_click_card', { event_name: event.title })}>
          <h3 className="mb-2 font-display text-xl font-bold text-brand-navy group-hover:text-brand-gold transition-colors">
            {event.title}
          </h3>
        </Link>
        <p className="mb-4 line-clamp-2 text-sm text-brand-navy/70">
          {event.description}
        </p>
        <Link
          to={`/blog/${event.slug}`}
          onClick={() => trackEvent('event_click_card', { event_name: event.title })}
          className="inline-flex items-center gap-2 text-base font-semibold text-brand-navy transition-colors hover:text-brand-gold"
        >
          View Details <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Reveal>
  );
}
