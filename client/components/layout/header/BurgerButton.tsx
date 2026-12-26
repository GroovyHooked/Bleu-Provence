import type { RefObject } from "preact";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUmami } from "@/hooks/useUmami";

interface BurgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
  ariaLabel?: string;
  buttonRef?: RefObject<HTMLButtonElement>;
}

export const BurgerButton = ({ 
  isOpen, 
  onClick, 
  className,
  ariaLabel,
  buttonRef,
}: BurgerButtonProps) => {
  const { trackEvent } = useUmami();

  const handleClick = () => {
    onClick();
    trackEvent('ui_navigation_click_menu_toggle', { state: isOpen ? 'closed' : 'open' });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      className={cn(
        "rounded-full border border-white/15 bg-white/10 p-2 text-brand-cream backdrop-blur-sm transition-all duration-200 hover:border-brand-gold/60 hover:bg-white/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold w-10 h-10 items-center justify-center",
        className
      )}
      aria-label={ariaLabel || (isOpen ? "Close menu" : "Open menu")}
    >
      {isOpen ? (
        <X className="h-5 w-5" />
      ) : (
        <Menu className="h-5 w-5" />
      )}
    </button>
  );
};