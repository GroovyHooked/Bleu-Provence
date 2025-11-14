import { Link } from "react-router-dom";
import { SquareArrowOutUpRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonBase } from "@/constants/buttonStyles";
import { RESY_LINK, CONSTANT_CONTACT_LINK } from "@/constants/contact";
import { usePrefetch } from "@/hooks/usePrefetch";

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "Our Story", href: "/#our-story" },
  { label: "Philosophy", href: "/#philosophy" },
  { label: "Sanctuary", href: "/#farm" },
  { label: "Wine", href: "/#wine" },
  { label: "Menu", href: "/menu" },
  { label: "Gift Card", href: "/giftcard" },
  { label: "Farm", href: "/farm" },
  { label: "Spaces", href: "/spaces" },
  {
    label: "Newsletter",
    href: CONSTANT_CONTACT_LINK,
  },
];

interface NavigationProps {
  isOpen: boolean;
  onClose: () => void;
  variant: NavigationVariant;
  handleNav: (href: string) => void;
  isTopbarSliderVisible?: boolean;
}

type NavigationVariant = "mobile" | "sidebar";

export const Navigation = ({
  isOpen,
  onClose,
  variant,
  handleNav,
  isTopbarSliderVisible,
}: NavigationProps): JSX.Element => {
  const isMobile = variant === "mobile";
  const { prefetchRoute } = usePrefetch();

  // Fonction pour déterminer si un href nécessite un prefetch
  const getRouteNameForPrefetch = (href: string): string | null => {
    const routeMap: Record<string, string> = {
      "/menu": "Menu",
      "/giftcard": "GiftCard",
      "/farm": "Farm",
      "/spaces": "Spaces",
      "/newsletter": "Newsletter",
    };
    return routeMap[href] || null;
  };

  const containerClasses = cn(
    isMobile
      ? isTopbarSliderVisible
        ? "md:hidden transition-all duration-700 h-[calc(100vh-112px)]"
        : "md:hidden transition-all duration-700 h-[calc(100vh-72px)]"
      : isTopbarSliderVisible
        ? "fixed top-10 left-0 bottom-0 z-40 w-80 bg-brand-header transition-transform duration-300 md:block hidden"
        : "fixed inset-0 z-40 w-80 bg-brand-header transition-transform duration-300 md:block hidden",
    isOpen
      ? isMobile
        ? "opacity-100 visible"
        : "translate-x-0"
      : isMobile
        ? "opacity-0 invisible"
        : "-translate-x-full",
  );

  const contentClasses = cn(
    isMobile
      ? "flex flex-col justify-between bg-brand-header/98 px-6 pb-10 pt-4 text-brand-cream transition duration-500 bg-brand-header overflow-auto h-full"
      : "flex h-full flex-col overflow-auto",
  );

  const navClasses = cn(
    isMobile ? "flex flex-col space-y-4 text-lg" : "flex-1 p-6",
  );

  const buttonContainerClasses = cn(
    isMobile ? "flex flex-col gap-3 pt-10" : "p-6 border-t border-white/10",
  );

  const buttonWrapperClasses = cn(
    isMobile ? "flex flex-col gap-3" : "space-y-3",
  );

  return (
    <div className={containerClasses}>
      <div className={contentClasses}>
        {/* Header pour la sidebar desktop */}
        {!isMobile && (
          <div
            className={cn(
              "flex xl:flex-row-reverse items-center justify-between p-6 px-7 border-b border-white/10 h-[75px]",
            )}
          >
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-white/10 p-2 text-brand-cream transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              aria-label="Close menu"
            >
              <X className="h-6 w-6 hover:text-brand-gold" />
            </button>

            <h2 className="font-[900] font-display text-2xl text-brand-cream">
              Menu
            </h2>
          </div>
        )}

        {/* Navigation items */}
        <nav className={cn(navClasses, "z-20")}>
          <ul
            className={cn(
              "duration-700 overflow-hidden transition-all",
              isMobile ? "flex flex-col" : "space-y-4",
            )}
          >
            {navItems.map((item, index) =>
              !item.label.includes("Newsletter") ? (
                <li
                  className={cn("duration-700", isMobile && "py-2 z-20")}
                  key={item.href}
                >
                  <Link
                    key={item.href}
                    to={item.href}
                    onMouseEnter={() => {
                      const routeName = getRouteNameForPrefetch(item.href);
                      if (routeName) {
                        prefetchRoute(routeName);
                      }
                    }}
                    onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                      e.preventDefault();
                      onClose();
                      handleNav(item.href);
                    }}
                    className={cn(
                      "py-1 ml-2",
                      isMobile
                        ? "transition duration-300 hover:text-brand-gold text-white font-normal text-xl"
                        : "block text-lg font-normal transition duration-300 hover:text-brand-gold text-white",
                      isMobile &&
                        "transition duration-300 hover:text-brand-gold text-white font-normal",
                    )}
                    style={
                      {
                        transitionDelay: `${index * 80}ms`,
                      } as React.CSSProperties
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "py-1 ml-2",
                    isMobile
                      ? "transition duration-300 hover:text-brand-gold text-white font-normal"
                      : "block text-lg font-normal transition duration-300 hover:text-brand-gold text-white",
                    isMobile &&
                      "transition duration-300 hover:text-brand-gold text-white font-normal",
                  )}
                >
                  {item.label}
                </a>
              ),
            )}
          </ul>
        </nav>

        {/* Boutons */}
        <div className={buttonContainerClasses}>
          <div className={buttonWrapperClasses}>
            <a
              href={RESY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className={cn(
                "duration-700",
                buttonBase,
                isMobile
                  ? "gap-2 bg-brand-gold text-brand-navy hover:text-white"
                  : "gap-2 bg-brand-gold text-brand-navy hover:text-white w-full justify-center",
              )}
            >
              Book a Table
              <SquareArrowOutUpRight
                className="h-3 w-3 mt-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="https://www.bleuprovencefinewines.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className={cn(
                "duration-700",
                buttonBase,
                isMobile
                  ? "gap-2 border border-brand-gold text-brand-cream"
                  : "gap-2 border border-brand-gold text-brand-cream hover:bg-brand-gold/10 w-full justify-center",
              )}
            >
              Shop Wine Online
              <SquareArrowOutUpRight
                className="h-3 w-3 mt-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="https://www.toasttab.com/bleu-provence/giftcards"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className={cn(
                buttonBase,
                "bg-brand-navy duration-700",
                isMobile
                  ? "gap-2 border bg-brand-navy border-white text-brand-cream"
                  : "gap-2 border bg-brand-navy border-white text-brand-cream hover:bg-brand-gold/10 w-full justify-center",
              )}
            >
              Buy A Gift Card
              <SquareArrowOutUpRight
                className="h-3 w-3 mt-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
