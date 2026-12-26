import { useState, useEffect } from "preact/hooks";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMenu } from "@/lib/menuContext";
import { useUmami } from "@/hooks/useUmami";
interface BackToTopButtonProps {
  // Component without props for now - interface maintained for scalability
}

export const BackToTopButton: React.FC<BackToTopButtonProps> = () => {
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const { isMenuOpen } = useMenu();
  const { trackEvent } = useUmami();

  useEffect(() => {
    // Handle scroll for back-to-top button
    const handleScroll = (): void => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = (event: React.MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    trackEvent('ui_click_back_to_top', { path: window.location.pathname });
  };

  return (
    <button
      onClick={scrollToTop}
      className={cn(
        isMenuOpen ? "hidden" : "fixed",
        "group bottom-7 right-7 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold/45 bg-brand-navy/90 text-brand-cream backdrop-blur-sm shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold hover:bg-brand-navy hover:text-brand-gold",
        showBackToTop ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-label="Back to top"
    >
      <ChevronUp className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
    </button>
  );
};
