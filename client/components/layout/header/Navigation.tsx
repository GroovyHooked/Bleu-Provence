import { useEffect, useRef, useCallback, useState } from "preact/hooks";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonBase } from "@/constants/buttonStyles";
import { usePrefetch } from "@/hooks/usePrefetch";
import { RESY_LINK, CONSTANT_CONTACT_LINK } from "@/constants/contact";
import { useUmami } from "@/hooks/useUmami";

interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

const navItems: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "Our Story", href: "/#our-story" },
  { label: "Philosophy", href: "/#philosophy" },
  { label: "Sanctuary", href: "/#farm" },
  { label: "Wine", href: "/wine" },
  { label: "Menu", href: "/menu" },
  { label: "Gift Card", href: "/giftcard" },
  { label: "Farm", href: "/farm" },
  { label: "Spaces", href: "/spaces" },
  { label: "Recipes", href: "/recipes" },
  { label: "News & Events", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  {
    label: "Newsletter",
    href: CONSTANT_CONTACT_LINK,
    external: true,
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
}: NavigationProps) => {
  const isMobile = variant === "mobile";
  const location = useLocation();
  const { prefetchRoute } = usePrefetch();
  const { trackEvent } = useUmami();
  const navRef = useRef<HTMLDivElement>(null);
  const [transitionsEnabled, setTransitionsEnabled] = useState(false);

  // Enable slide/fade transitions only after initial paint so the closed
  // prerendered sidebar never animates out on first load.
  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      setTransitionsEnabled(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Scroll animation to indicate that there is more content
  useEffect(() => {
    if (isOpen && navRef.current) {
      // Delay to allow the DOM to load after the menu opens
      const timeoutId = setTimeout(() => {
        const navElement = navRef.current;
        if (navElement) {
          const scrollHeight = navElement.scrollHeight;
          const clientHeight = navElement.clientHeight;

          const hasScrolled = localStorage.getItem("hasScrolled");

          // If the content exceeds the visible height, trigger a scroll animation.
          if (scrollHeight > clientHeight && !hasScrolled) {
            const scrollToBottom = () => {
              navElement.scrollTo({
                top: scrollHeight - clientHeight,
                behavior: "smooth",
              });
            };

            const scrollToTop = () => {
              navElement.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            };

            localStorage.setItem("hasScrolled", "true");

            // Animation: scroll down then back up to indicate more content
            setTimeout(scrollToBottom, 500);
            setTimeout(scrollToTop, 1300);
          }
        }
      }, 100); // Short delay to ensure that the DOM is rendered

      return () => clearTimeout(timeoutId);
    }
  }, [isMobile, isOpen]);

  // Fonction pour déterminer si un href nécessite un prefetch
  const getRouteNameForPrefetch = (href: string): string | null => {
    const routeMap: Record<string, string> = {
      "/menu": "Menu",
      "/wine": "Wine",
      "/giftcard": "GiftCard",
      "/farm": "Farm",
      "/spaces": "Spaces",
      "/blog": "Blog",
      "/faq": "Faq",
    };
    return routeMap[href] || null;
  };

  const prefetchIfNeeded = useCallback(
    (href: string): void => {
      // Skip prefetch on home to avoid loading unnecessary chunks during LCP
      if (location.pathname === "/") {
        return;
      }
      const routeName = getRouteNameForPrefetch(href);
      if (routeName) {
        prefetchRoute(routeName);
      }
    },
    [prefetchRoute, location.pathname],
  );

  const containerClasses = cn(
    isMobile
      ? isTopbarSliderVisible
        ? "md:hidden h-[calc(100dvh-112px)]"
        : "md:hidden h-[calc(100dvh-72px)]"
      : isTopbarSliderVisible
        ? "fixed top-10 left-0 bottom-0 z-40 w-80 bg-brand-header md:block hidden"
        : "fixed inset-0 z-40 w-80 bg-brand-header md:block hidden",
    transitionsEnabled &&
      (isMobile ? "transition-all duration-700" : "transition-transform duration-300"),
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
      ? "flex flex-col justify-between bg-brand-header/98 px-6 pb-10 text-brand-cream transition duration-500 bg-brand-header overflow-auto h-full"
      : "flex h-full flex-col overflow-auto",
  );

  const navClasses = cn(
    isMobile ? "flex flex-col space-y-4 pt-2 text-lg" : "flex-1 p-6",
  );

  // Base link classes to avoid duplication
  const baseLinkClasses = "transition duration-300 text-white font-normal";
  const mobileLinkClasses = "text-xl";
  const desktopLinkClasses = "block text-lg hover:text-brand-gold text-white";

  const buttonContainerClasses = cn(
    isMobile ? "flex flex-col gap-3 pt-6" : "p-6 border-t border-white/10",
  );

  const buttonWrapperClasses = cn(
    isMobile ? "flex flex-col gap-3" : "space-y-3",
  );

  return (
    <div
      id={isMobile ? "mobile-navigation" : "sidebar-navigation"}
      aria-hidden={!isOpen}
      className={containerClasses}
    >
      <div ref={navRef} className={contentClasses}>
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

            <div className="font-[900] font-display text-2xl text-brand-cream">
              Menu
            </div>
          </div>
        )}

        {/* Navigation items */}
        <nav aria-label="Main navigation" className={cn(navClasses)}>
          <ul
            className={cn(
              "duration-700 overflow-hidden transition-all",
              isMobile ? "flex flex-col" : "space-y-4",
            )}
          >
            {navItems.map((item, index) =>
              !item.external ? (
                <li
                  className={cn("duration-700", isMobile && "py-3 z-20")}
                  key={item.href}
                >
                  <Link
                    to={item.href}
                    onMouseEnter={() => prefetchIfNeeded(item.href)}
                    onFocus={() => prefetchIfNeeded(item.href)}
                    onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                      e.preventDefault();
                      onClose();
                      handleNav(item.href);
                      trackEvent("ui_navigation_click_link", {
                        label: item.label,
                        href: item.href,
                      });
                    }}
                    className={cn(
                      "py-1 ml-2",
                      baseLinkClasses,
                      isMobile ? mobileLinkClasses : desktopLinkClasses,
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
                <li
                  key={item.href}
                  className={cn("duration-700", isMobile && "py-2 z-20")}
                >
                  <a
                    href={item.href}
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("ui_navigation_click_link", {
                        label: item.label,
                        href: item.href,
                        external: true,
                      })
                    }
                    className={cn(
                      "py-1 ml-2",
                      baseLinkClasses,
                      isMobile ? mobileLinkClasses : desktopLinkClasses,
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        {/* Boutons */}
        <div className={buttonContainerClasses}>
          <div className={buttonWrapperClasses}>
            <a
              href={RESY_LINK}
              rel="noopener noreferrer"
              onClick={() => {
                onClose();
                trackEvent("ui_navigation_click_cta_book_table", {
                  label: "Book a Table",
                  href: RESY_LINK,
                });
              }}
              className={cn(
                "duration-700",
                buttonBase,
                isMobile
                  ? "gap-2 bg-brand-button border border-brand-buttonHover hover:bg-brand-buttonHover text-brand-navy hover:text-white"
                  : "gap-2 bg-brand-button border border-brand-buttonHover hover:bg-brand-buttonHover text-brand-navy hover:text-white w-full justify-center",
              )}
            >
              Book a Table
            </a>
            <a
              href="https://www.bleuprovencefinewines.com/"
              rel="noopener noreferrer"
              onClick={() => {
                onClose();
                trackEvent("ui_navigation_click_cta_wines_shop", {
                  label: "Shop Wine Online",
                  href: "https://www.bleuprovencefinewines.com/",
                });
              }}
              className={cn(
                "duration-700",
                buttonBase,
                isMobile
                  ? "gap-2 border border-brand-gold text-brand-cream"
                  : "gap-2 border border-brand-gold text-brand-cream hover:bg-brand-gold/10 w-full justify-center",
              )}
            >
              Shop Wine Online
            </a>
            <a
              href="https://www.toasttab.com/bleu-provence/giftcards"
              rel="noopener noreferrer"
              onClick={() => {
                onClose();
                trackEvent("ui_navigation_click_cta_giftcard", {
                  label: "Buy A Gift Card",
                  href: "https://www.toasttab.com/bleu-provence/giftcards",
                });
              }}
              className={cn(
                buttonBase,
                "bg-brand-navy duration-700",
                isMobile
                  ? "gap-2 border bg-brand-navy border-white text-brand-cream"
                  : "gap-2 border bg-brand-navy border-white text-brand-cream hover:bg-brand-gold/10 w-full justify-center",
              )}
            >
              Buy A Gift Card
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
