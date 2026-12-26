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

export interface BurgerRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const SIDEBAR_WIDTH_PX = 320;

interface NavigationProps {
  isOpen: boolean;
  onClose: () => void;
  variant: NavigationVariant;
  handleNav: (href: string) => void;
  isTopbarSliderVisible?: boolean;
  burgerRect?: BurgerRect | null;
}

type NavigationVariant = "mobile" | "sidebar";

export const Navigation = ({
  isOpen,
  onClose,
  variant,
  handleNav,
  isTopbarSliderVisible,
  burgerRect,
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
        ? "md:hidden h-[calc(100dvh-108px-env(safe-area-inset-top,0px))]"
        : "md:hidden h-[calc(100dvh-68px-env(safe-area-inset-top,0px))]"
      : isTopbarSliderVisible
        ? "fixed top-[calc(40px+env(safe-area-inset-top,0px))] left-0 bottom-0 z-[48] w-80 bg-brand-header border-r border-white/15 shadow-2xl hidden md:flex md:flex-col"
        : "fixed inset-0 z-[48] w-80 bg-brand-header border-r border-white/15 shadow-2xl hidden md:flex md:flex-col",
    transitionsEnabled &&
      (isMobile ? "transition-all duration-500" : "transition-transform duration-300 ease-out"),
    isOpen
      ? isMobile
        ? "opacity-100 visible"
        : "translate-x-0"
      : isMobile
        ? "opacity-0 invisible"
        : "-translate-x-full",
  );

  const sidebarTop = isTopbarSliderVisible ? 40 : 0;
  const isCloseButtonInsideSidebar = !burgerRect || burgerRect.left < SIDEBAR_WIDTH_PX;
  const isCloseButtonOutsideEdge =
    !!burgerRect && burgerRect.left + burgerRect.width > SIDEBAR_WIDTH_PX;
  const topSpacerHeight = burgerRect
    ? Math.max(68, Math.round(burgerRect.top + burgerRect.height - sidebarTop + 14))
    : 68;

  const contentClasses = cn(
    isMobile
      ? "flex flex-col justify-between bg-brand-header/98 px-6 pb-10 text-brand-cream overflow-auto h-full"
      : "flex flex-1 min-h-0 flex-col overflow-auto",
  );

  const navClasses = cn(
    isMobile
      ? "flex flex-col pt-4 text-lg"
      : isCloseButtonInsideSidebar
        ? "flex-1 px-6 pt-2 pb-5"
        : "flex-1 px-6 pt-6 pb-5",
  );

  // Base link classes to avoid duplication
  const baseLinkClasses =
    "group flex items-center gap-3 transition-all duration-200 text-brand-cream/90 hover:text-white hover:translate-x-1 font-normal";
  const mobileLinkClasses = "text-lg py-2";
  const desktopLinkClasses = "text-[16px] py-1.5 tracking-[0.02em]";

  const buttonContainerClasses = cn(
    isMobile ? "flex flex-col gap-3 pt-6 border-t border-white/15" : "p-6 border-t border-white/15",
  );

  const buttonWrapperClasses = cn(
    isMobile ? "flex flex-col gap-2.5" : "space-y-2.5",
  );

  return (
    <>
      <div
        id={isMobile ? "mobile-navigation" : "sidebar-navigation"}
        aria-hidden={!isOpen}
        className={containerClasses}
      >
        {/* Top clearance matching the burger button height when the close button sits over the sidebar */}
        {!isMobile && isCloseButtonInsideSidebar && (
          <div
            className="shrink-0"
            style={{ height: `${topSpacerHeight}px` }}
            aria-hidden="true"
          />
        )}

        <div ref={navRef} className={contentClasses}>
          {/* Navigation items */}
        <nav aria-label="Main navigation" className={cn(navClasses)}>
          <ul
            className={cn(
              "overflow-hidden",
              isMobile ? "flex flex-col divide-y divide-white/10" : "space-y-1",
            )}
          >
            {navItems.map((item, index) => {
              const isActive =
                !item.external &&
                (item.href === location.pathname ||
                  (item.href === "/#home" && location.pathname === "/" && !location.hash));
              const addGroupDivider = !isMobile && (index === 4 || index === 9);

              return !item.external ? (
                <li
                  className={cn(
                    isMobile && "py-1 z-20",
                    addGroupDivider && "mt-3 pt-3 border-t border-white/15",
                  )}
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
                      "px-2",
                      baseLinkClasses,
                      isMobile ? mobileLinkClasses : desktopLinkClasses,
                      isActive && "text-white font-medium",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-colors duration-200",
                        isActive
                          ? "bg-brand-gold"
                          : "bg-transparent group-hover:bg-brand-gold/70",
                      )}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ) : (
                <li
                  key={item.href}
                  className={cn(isMobile && "py-1 z-20")}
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
                      "px-2",
                      baseLinkClasses,
                      isMobile ? mobileLinkClasses : desktopLinkClasses,
                    )}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-transparent group-hover:bg-brand-gold/70 transition-colors duration-200"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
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
                buttonBase,
                "gap-2 bg-brand-button border border-brand-buttonHover/70 hover:bg-brand-buttonHover text-brand-navy hover:text-white w-full justify-center shadow-sm",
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
                buttonBase,
                "gap-2 border border-brand-cream/45 bg-white/[0.06] text-brand-cream hover:border-brand-gold hover:bg-brand-gold/15 hover:text-white w-full justify-center",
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
                "gap-2 border border-brand-cream/45 bg-white/[0.06] text-brand-cream hover:border-brand-gold hover:bg-brand-gold/15 hover:text-white w-full justify-center",
              )}
            >
              Buy A Gift Card
            </a>
          </div>
          </div>
        </div>
      </div>

      {/* Desktop close button positioned directly on top of the header burger button */}
      {!isMobile && isOpen && (
        <button
          type="button"
          onClick={onClose}
          style={
            burgerRect
              ? {
                  top: `${burgerRect.top}px`,
                  left: `${burgerRect.left}px`,
                  width: `${burgerRect.width}px`,
                  height: `${burgerRect.height}px`,
                }
              : {
                  top: `${sidebarTop + 14}px`,
                  left: "32px",
                }
          }
          className={cn(
            "fixed z-[49] hidden md:flex items-center justify-center rounded-full border border-white/15 p-2 text-brand-cream backdrop-blur-sm transition-colors duration-200 hover:border-brand-gold/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold w-10 h-10",
            isCloseButtonOutsideEdge
              ? "bg-brand-header/95 shadow-lg hover:bg-brand-header"
              : "bg-white/10 hover:bg-white/20",
          )}
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </>
  );
};
