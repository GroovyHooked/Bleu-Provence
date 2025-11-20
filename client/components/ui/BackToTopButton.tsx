import { useState, useEffect } from "preact/compat";
import { ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMenu } from "@/App";
interface BackToTopButtonProps {
  // Component without props for now - interface maintained for scalability
}

export const BackToTopButton: React.FC<BackToTopButtonProps> = () => {
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const { isMenuOpen } = useMenu();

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
  };

  return (
    <button
      onClick={scrollToTop}
      className={cn(
        isMenuOpen ? "hidden" : "fixed",
        "bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold shadow-lg transition-all duration-300 hover:bg-brand-header",
        showBackToTop ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      aria-label="Back to top"
    >
      <ChevronUp className="h-6 w-6 text-white" />
    </button>
  );
};
