import { useEffect, useLayoutEffect, useCallback, useRef, useState } from "preact/hooks";
import { useLocation, useNavigate, Link } from "react-router-dom";

import { Navigation, type BurgerRect } from "./Navigation";
import { cn } from "@/lib/utils";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { useWhichDevice, useIsMobile } from "@/hooks/use-mobile";
import { BurgerButton } from "./BurgerButton";
import { buttonBase } from "@/constants/buttonStyles";
import { RESY_LINK } from "@/constants/contact";
import simpleLogo from "@/assets/images/header/Bleu-Provence-simple-logo.png";
import simpleLogoWebp from "@/assets/images/header/Bleu-Provence-simple-logo.webp";
import { useUmami } from "@/hooks/useUmami";

export const Header = ({
  isTopbarSliderVisible,
  isOnPage,
  isScrolled,
  isMenuOpen,
  setIsMenuOpen,
}) => {
  const isMobile = useIsMobile();
  const deviceType = useWhichDevice();
  const { trackEvent } = useUmami();
  const headerRef = useRef<HTMLElement>(null);
  const desktopBurgerRef = useRef<HTMLButtonElement>(null);
  const [burgerRect, setBurgerRect] = useState<BurgerRect | null>(null);

  const updateBurgerRect = useCallback(() => {
    const el = desktopBurgerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;

    setBurgerRect((prev) => {
      if (
        prev &&
        Math.abs(prev.top - rect.top) < 0.5 &&
        Math.abs(prev.left - rect.left) < 0.5 &&
        Math.abs(prev.width - rect.width) < 0.5 &&
        Math.abs(prev.height - rect.height) < 0.5
      ) {
        return prev;
      }
      return {
        top: rect.top,
        left: rect.left,
        width: rect.width,
        height: rect.height,
      };
    });
  }, []);

  const { hash, pathname } = useLocation();
  const navigate = useNavigate();

  const isLogoDisplayed = () => {
    if (isOnPage.home && !isScrolled) {
      return false;
    }
    return true;
  };

  const desktopQuickLinks = [
    { label: "Menu", href: "/menu" },
    { label: "Wine", href: "/wine" },
    { label: "Farm", href: "/farm" },
    { label: "Spaces", href: "/spaces" },
  ] as const;

  const isHeaderLogoWhite = () => {
    if (
      (isOnPage.giftcard || isOnPage.spaces || isOnPage.farm || isOnPage.wine) &&
      !isScrolled &&
      isMenuOpen
    ) {
      return false;
    }
    if (isOnPage.blog && !isScrolled && !isOnPage.notfound) {
      return false;
    }
    if (isOnPage.recipes && !isScrolled && !isOnPage.notfound) {
      return false;
    }
    if (isOnPage.faq && !isScrolled && !isOnPage.notfound) {
      return false;
    }
    if (!isOnPage.menu && !isScrolled && !isOnPage.notfound) {
      return true;
    }
    return false;
  };

  // Robust anchor scrolling: wait until element is present and laid out
  const scrollToId = useCallback((id: string) => {
    if (typeof document === "undefined") return;

    const tryScroll = (attemptsLeft: number) => {
      const el = document.getElementById(id);
      if (el && el.offsetParent !== null) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      if (attemptsLeft > 0) {
        requestAnimationFrame(() => tryScroll(attemptsLeft - 1));
      }
    };

    // for ~15 frames (~250ms at 60fps)
    tryScroll(15);
  }, []);

  const handleNav = useCallback(
    (href: string) => {
      if (href.includes("#")) {
        const sectionId = href.split("#")[1];

        if (pathname !== "/") {
          localStorage.setItem("scrollToSection", sectionId);
          navigate("/");
          return;
        }

        scrollToId(sectionId);
      } else {
        navigate(href);
      }
    },
    [pathname, navigate, scrollToId],
  );

  useEffect(() => {
    // Check if we have a stored section to scroll to (from another page)
    const storedSection = localStorage.getItem("scrollToSection");

    if (storedSection) {
      // Clear the stored section immediately to prevent future unwanted scrolls
      localStorage.removeItem("scrollToSection");

      // Small timeout to ensure the page is fully loaded
      setTimeout(() => {
        scrollToId(storedSection);
      }, 100);
    } else if (hash) {
      // If a hash exists (e.g., #wine), scroll to the corresponding section
      const sectionId = hash.replace("#", "");
      setTimeout(() => {
        scrollToId(sectionId);
      }, 0);
    } else {
      // Si pas d'ancre (ex. : /giftcard), défiler en haut de la page
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [hash, pathname]); // Dépendances : hash et pathname pour réagir aux changements de route

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.classList.toggle("overflow-hidden", isMenuOpen);
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isMenuOpen]);

  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    updateBurgerRect();
    const rafId = requestAnimationFrame(updateBurgerRect);
    return () => cancelAnimationFrame(rafId);
  }, [
    updateBurgerRect,
    isMenuOpen,
    isTopbarSliderVisible,
    isScrolled,
    pathname,
    deviceType.isDesktop,
    deviceType.isTablet,
  ]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => updateBurgerRect();
    window.addEventListener("resize", handleResize);

    const headerEl = headerRef.current;
    const handleTransitionEnd = (event: TransitionEvent) => {
      if (event.target === headerEl) {
        updateBurgerRect();
      }
    };
    headerEl?.addEventListener("transitionend", handleTransitionEnd);

    let observer: ResizeObserver | null = null;
    if (headerEl && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(updateBurgerRect);
      observer.observe(headerEl);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      headerEl?.removeEventListener("transitionend", handleTransitionEnd);
      observer?.disconnect();
    };
  }, [updateBurgerRect]);

  const toggleMenu = useCallback(() => {
    updateBurgerRect();
    setIsMenuOpen((prev) => !prev);
  }, [setIsMenuOpen, updateBurgerRect]);
  const closeMenu = useCallback(() => setIsMenuOpen(false), [setIsMenuOpen]);

  const isSolidBar =
    isScrolled ||
    (isMenuOpen && isMobile) ||
    isOnPage.menu ||
    isOnPage.blog ||
    isOnPage.notfound ||
    isOnPage.recipes ||
    isOnPage.faq;

  return (
    <>
      <header
        ref={headerRef}
        aria-label="Site header"
        className={cn(
          "fixed inset-x-0 z-40 transition-all duration-300",
          isSolidBar
            ? "bg-brand-header/95 backdrop-blur-md shadow-[0_6px_26px_-8px_rgba(28,42,74,0.28)] border-b border-white/15"
            : "bg-gradient-to-b from-brand-navy/55 to-transparent",
          isTopbarSliderVisible
            ? "top-[calc(40px+env(safe-area-inset-top,0px))]"
            : "top-[env(safe-area-inset-top,0px)]",
          isOnPage.giftcard &&
            !isScrolled &&
            "border-b border-brand-gold/30",
        )}
      >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8 md:py-3.5">
        <div className="flex items-center gap-2 md:gap-3">
          {/* Burger button for tablet/desktop */}
          <BurgerButton
            buttonRef={desktopBurgerRef}
            isOpen={isMenuOpen}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls={
              deviceType.isDesktop ? "sidebar-navigation" : "mobile-navigation"
            }
            className="md:flex hidden hover:text-brand-gold w-10 h-10 items-center justify-center"
          />

          {/* Burger button for mobile */}
          <BurgerButton
            isOpen={isMenuOpen}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls={
              deviceType.isDesktop ? "sidebar-navigation" : "mobile-navigation"
            }
            className="md:hidden w-10 h-10 flex items-center justify-center"
          />

          <Link
            to="/"
            onClick={(e) => {
              e.preventDefault();
              closeMenu();
              if (pathname !== "/") {
                localStorage.setItem("scrollToSection", "home");
                navigate("/");
              } else {
                scrollToId("home");
              }
              trackEvent("ui_header_click_logo");
            }}
            className="font-[900] font-display text-xl xs:text-2xl tracking-wide"
            aria-label="Back to home page"
          >
            {isLogoDisplayed() && (
              <ImageOptimized
                src={simpleLogoWebp}
                fallbackSrc={simpleLogo}
                alt="Bleu Provence Logo"
                title="Bleu Provence Logo"
                className={cn(
                  "h-8 xs-xs:h-9 md:h-11 w-auto md:-translate-y-0.5 transition-opacity duration-200 hover:opacity-90",
                  isHeaderLogoWhite() &&
                    "invert-[.97] sepia-[.1] saturate-[.02] hue-rotate-[49deg] brightness-[1.14] contrast-100",
                )}
                width={400}
                height={200}
                loading={!isOnPage.home ? "eager" : "lazy"}
                fetchPriority={!isOnPage.home ? "high" : "low"}
              />
            )}
            <span className="sr-only">Home page</span>
          </Link>
        </div>

        {/* Subtle minimalist quick navigation on desktop */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-7"
        >
          {desktopQuickLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "relative py-1 text-[13px] font-medium uppercase tracking-[0.16em] transition-colors duration-200",
                  isActive
                    ? "text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-brand-gold"
                    : "text-brand-cream/85 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 lg:gap-2.5">
          <a
            href={RESY_LINK}
            rel="noopener noreferrer"
            className={cn(
              buttonBase,
              "text-xs px-3 py-2 xs-xs:text-[13px] md:text-sm xs-xs:px-4 gap-1 bg-brand-button hover:bg-brand-buttonHover border border-brand-buttonHover/70 text-brand-navy shadow-sm hover:-translate-y-0.5 hover:text-white",
            )}
          >
            Book a Table
          </a>

          <a
            href="https://www.bleuprovencefinewines.com/"
            rel="noopener noreferrer"
            onClick={() => trackEvent("ui_header_click_shop_wine")}
            className={cn(
              buttonBase,
              "hidden sm-sm:flex text-[13px] md:text-sm px-4 py-2 gap-1 border border-brand-cream/45 bg-white/[0.06] text-brand-cream backdrop-blur-sm hover:-translate-y-0.5 hover:border-brand-gold hover:bg-brand-gold/15 hover:text-white md:shrink-0",
            )}
          >
            Shop Wine
          </a>
          {pathname !== "/giftcard" && (
            <a
              href="https://www.toasttab.com/bleu-provence/giftcards"
              rel="noopener noreferrer"
              onClick={() => trackEvent("ui_header_click_giftcard")}
              className={cn(
                buttonBase,
                "text-xs xs-xs:text-[13px] md:text-sm px-4 py-2 hidden sm:flex gap-1 border border-brand-cream/45 bg-white/[0.06] text-brand-cream backdrop-blur-sm hover:-translate-y-0.5 hover:border-brand-gold hover:bg-brand-gold/15 hover:text-white md:shrink-0",
                !isScrolled && isOnPage.home && "flex",
              )}
            >
              Gift Card
            </a>
          )}
        </div>
      </div>

        {/* Mobile navigation stays inside header flow */}
        {!(deviceType.isDesktop || deviceType.isTablet) && isMenuOpen && (
          <Navigation
            isTopbarSliderVisible={isTopbarSliderVisible}
            isOpen={isMenuOpen}
            onClose={closeMenu}
            variant="mobile"
            handleNav={handleNav}
          />
        )}
      </header>

      {/* Desktop/tablet sidebar & overlay rendered outside <header> so backdrop-blur on <header> never traps fixed positioning */}
      {(deviceType.isDesktop || deviceType.isTablet) && (
        <>
          <Navigation
            isTopbarSliderVisible={isTopbarSliderVisible}
            isOpen={isMenuOpen}
            onClose={closeMenu}
            variant="sidebar"
            handleNav={handleNav}
            burgerRect={burgerRect}
          />

          {isMenuOpen && (
            <div
              className={cn(
                "fixed z-[45] bg-brand-navy/55 backdrop-blur-[2px] md:block hidden transition-opacity duration-300",
                isTopbarSliderVisible
                  ? "top-[calc(40px+env(safe-area-inset-top,0px))] inset-x-0 bottom-0"
                  : "inset-0",
              )}
              role="presentation"
              onClick={closeMenu}
            />
          )}
        </>
      )}
    </>
  );
};
