import { useState, useEffect } from "preact/hooks";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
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
  const { trackEvent } = useUmami();

  // Sample slides data - you can replace this with your actual content
  const slides: Slide[] = [
    {
      text: "Valentine’s Day: One Night of Romance",
      href: "/blog/valentines-day-specials",
    },
    {
      text: "20% OFF your entire check daily 5 PM - 5:30 PM",
      href: "/blog/early-dining",
    },
    { text: "New Menu Available - Try our seasonal dishes", href: "/menu" },
    { text: "Happy Hour: 5 PM - 6 PM daily", href: "/blog/happy-hour" },
    {
      text: "Feb 1 Only: Chef Gaspard’s Wagyu Beef Wellington",
      href: "/blog/beef-wellington",
    },
    {
      text: "Uncover Bleu Provence’s Tapenade Recipe",
      href: "/blog/artisanal-black-olive-provencal-tapenade",
    },
    {
      text: "Clément Cariot's Sparkling Wine Secrets",
      href: "/blog/unique-sparkling-wines",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div
      className={cn(
        "inset-x-0 top-0 h-[40px] z-50 bg-brand-navy text-white py-2 overflow-hidden",
        isTopbarSliderVisible ? "fixed" : "hidden",
        !isScrolled && location.pathname === "/giftcard" && "bg-brand-header",
      )}
    >
      <div className="relative h-8">
        <div
          className="absolute top-0 left-0 w-full flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <div key={index} className="flex-shrink-0 w-full text-center px-4">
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
      </div>
      <div
        className="absolute top-0 right-0 flex items-center h-full w-[40px] px-2 cursor-pointer"
        onClick={() => {
          trackEvent("ui_topbar_click_close");
          setIsTopbarSliderVisible(false);
        }}
      >
        <X className="h-5 w-5 hover:text-brand-gold" />
      </div>
    </div>
  );
};
