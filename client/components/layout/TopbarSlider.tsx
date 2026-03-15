import { useState, useEffect, useRef, useCallback } from "preact/hooks";
import { Link } from "react-router-dom";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUmami } from "@/hooks/useUmami";

interface TopbarSliderProps {
  isScrolled: boolean;
  isTopbarSliderVisible: boolean;
  setIsTopbarSliderVisible: (visible: boolean) => void;
  setIsMenuOpen: (open: boolean) => void;
}

interface Slide {
  text: string;
  href?: string;
  external?: boolean;
}

export const TopbarSlider = ({
  isScrolled,
  isTopbarSliderVisible,
  setIsTopbarSliderVisible,
  setIsMenuOpen,
}: TopbarSliderProps) => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const { trackEvent } = useUmami();

  const slides: Slide[] = [
    {
      text: "20% OFF your entire check daily 5 PM - 5:30 PM",
      href: "/blog/early-dining",
    },
    { text: "New Menu Available - Try our seasonal dishes", href: "/menu" },
    {
      text: "Chef Gaspard's Dover Sole Meunière – Fridays",
      href: "/blog/dover-sole",
    },
    { text: "Happy Hour: 5 PM - 6 PM daily", href: "/blog/happy-hour" },
    {
      text: "Uncover Bleu Provence's Tapenade Recipe",
      href: "/blog/artisanal-black-olive-provencal-tapenade",
    },
    {
      text: "Clément Cariot's Sparkling Wine Secrets",
      href: "/blog/unique-sparkling-wines",
    },
  ];

  const minSwipeDistance = 50;

  const goToSlide = useCallback(
    (index: number) => {
      setCurrentSlide(index);
      trackEvent("ui_topbar_slide_navigate", { slide: index.toString() });
    },
    [trackEvent]
  );

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, slides.length, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  }, [currentSlide, slides.length, goToSlide]);

  // Auto-rotation with pause on manual interaction
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length, isPaused]);

  // Touch handlers for swipe navigation
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
    setIsPaused(true);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }

    // Resume auto-rotation after 3 seconds of no interaction
    setTimeout(() => setIsPaused(false), 3000);
  };

  // Keyboard navigation support
  useEffect(() => {
    if (!isTopbarSliderVisible) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prevSlide();
        setIsPaused(true);
        setTimeout(() => setIsPaused(false), 3000);
      } else if (e.key === "ArrowRight") {
        nextSlide();
        setIsPaused(true);
        setTimeout(() => setIsPaused(false), 3000);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isTopbarSliderVisible, nextSlide, prevSlide]);

  return (
    <div
      className={cn(
        "inset-x-0 top-0 h-[40px] z-50 bg-brand-navy text-white py-2 overflow-hidden",
        isTopbarSliderVisible ? "fixed" : "hidden",
        !isScrolled && location.pathname === "/giftcard" && "bg-brand-header"
      )}
    >
      <div className="relative h-8">
        <div
          ref={sliderRef}
          className="absolute top-0 left-0 w-full flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          // Touch events with passive listeners for better scroll performance
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          // Prevent default touch behavior to avoid page scroll interference
          onTouchCancel={() => {
            setTimeout(() => setIsPaused(false), 3000);
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-full text-center px-12"
              // Safari: prevent horizontal scroll bounce
              style={{ touchAction: "pan-y" }}
            >
              {!slide.href ? (
                <span className="text-sm font-800 font-josefin">
                  {slide.text}
                </span>
              ) : slide.external ? (
                <a
                  href={slide.href}
                  onClick={() => {
                    setIsMenuOpen(false);
                    trackEvent("ui_topbar_click_slide", {
                      text: slide.text,
                      href: slide.href,
                    });
                  }}
                  rel="noopener noreferrer"
                  className="text-sm font-800 font-josefin text-brand-cream hover:text-brand-gold underline"
                >
                  {slide.text}
                </a>
              ) : (
                <Link
                  to={slide.href}
                  onClick={() => {
                    setIsMenuOpen(false);
                    trackEvent("ui_topbar_click_slide", {
                      text: slide.text,
                      href: slide.href,
                    });
                  }}
                  className="text-sm font-800 font-josefin text-brand-cream hover:text-brand-gold underline"
                >
                  {slide.text}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Left navigation button */}
        <button
          className="absolute left-0 top-0 h-full w-10 flex items-center justify-center bg-brand-navy/80 hover:bg-brand-navy transition-colors cursor-pointer z-10"
          onClick={() => {
            prevSlide();
            setIsPaused(true);
            setTimeout(() => setIsPaused(false), 3000);
            trackEvent("ui_topbar_click_prev");
          }}
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4 hover:text-brand-gold" />
        </button>

        {/* Right navigation button */}
        <button
          className="absolute right-10 top-0 h-full w-10 flex items-center justify-center bg-brand-navy/80 hover:bg-brand-navy transition-colors cursor-pointer z-10"
          onClick={() => {
            nextSlide();
            setIsPaused(true);
            setTimeout(() => setIsPaused(false), 3000);
            trackEvent("ui_topbar_click_next");
          }}
          aria-label="Next slide"
        >
          <ChevronRight className="h-4 w-4 hover:text-brand-gold" />
        </button>

        {/* Slide indicators */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-1.5">
          {slides.map((_, index) => (
            <button
              key={index}
              className={cn(
                "w-2 h-2 rounded-full transition-all cursor-pointer",
                index === currentSlide
                  ? "bg-brand-cream w-4"
                  : "bg-brand-navy/50 hover:bg-brand-navy/80"
              )}
              onClick={() => {
                goToSlide(index);
                setIsPaused(true);
                setTimeout(() => setIsPaused(false), 3000);
              }}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide ? "true" : "false"}
            />
          ))}
        </div>
      </div>

      {/* Close button */}
      <div
        className="absolute top-0 right-0 flex items-center h-full w-[40px] px-2 cursor-pointer"
        onClick={() => {
          trackEvent("ui_topbar_click_close");
          setIsTopbarSliderVisible(false);
        }}
        role="button"
        aria-label="Close topbar"
      >
        <X className="h-5 w-5 hover:text-brand-gold" />
      </div>
    </div>
  );
};