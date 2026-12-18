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
        "group bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand-button hover:bg-brand-buttonHover hover:text-white border border-brand-buttonHover shadow-lg transition-all duration-300 md:hover:bg-brand-buttonHover",
        showBackToTop ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-label="Back to top"
    >
      <ChevronUp className="h-6 w-6 text-brand-navy group-hover:text-white transition-colors" />
    </button>
  );
};
