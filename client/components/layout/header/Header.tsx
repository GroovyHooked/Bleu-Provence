import { useEffect, useCallback } from "preact/compat";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { SquareArrowOutUpRight } from "lucide-react";
import { Navigation } from "./Navigation";
import { cn } from "@/lib/utils";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { useWhichDevice, useIsMobile } from "@/hooks/use-mobile";
import { BurgerButton } from "./BurgerButton";
import { buttonBase } from "@/constants/buttonStyles";
import { RESY_LINK } from "@/constants/contact";
import simpleLogo from "@/assets/images/header/Bleu-Provence-simple-logo.png";
import simpleLogoWebp from "@/assets/images/header/Bleu-Provence-simple-logo.webp";

export const Header = ({
  isTopbarSliderVisible,
  isOnPage,
  isScrolled,
  isMenuOpen,
  setIsMenuOpen,
}) => {
  const isMobile = useIsMobile();
  const deviceType = useWhichDevice();

  const { hash, pathname } = useLocation();
  const navigate = useNavigate();

  const isLogoDisplayed = () => {
    if (isOnPage.home && !isScrolled) {
      return false;
    }
    return true;
  };

  const isHeaderLogoWhite = () => {
    if ((isOnPage.giftcard || isOnPage.spaces || isOnPage.farm) && !isScrolled && isMenuOpen) {
      return false;
    }
     if (isOnPage.blog && !isScrolled && !isOnPage.notfound) {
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

  const handleNav = useCallback((href: string) => {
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
  }, [pathname, navigate, scrollToId]);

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

  const toggleMenu = useCallback(() => setIsMenuOpen((prev) => !prev), [setIsMenuOpen]);
  const closeMenu = useCallback(() => setIsMenuOpen(false), [setIsMenuOpen]);

  return (
    <header
      aria-label="Site header"
      className={cn(
        isScrolled
          ? "fixed inset-x-0 top-0 z-50 transition-all duration-200 h-[75px] bg-brand-header opacity-100 visible"
          : isMenuOpen && isMobile
            ? "fixed inset-x-0 top-0 z-50 transition-all duration-200 bg-brand-header opacity-100 visible"
            : "fixed inset-x-0 top-0 z-50 transition-all duration-200 bg-transparent",
        isTopbarSliderVisible && "mt-10",
        isOnPage.menu && !isScrolled && "border-b-[0.5px] border-brand-navy",
        isOnPage.giftcard &&
          !isScrolled &&
          "border-b-[0.5px] border-brand-gold",
        isOnPage.notfound && "bg-brand-header",
        isOnPage.blog && "bg-brand-header",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <div className="flex items-center gap-[6px] sm-sm:gap-2 md:gap-3">
          {/* Burger button for tablet/desktop */}
          <BurgerButton
            isOpen={isMenuOpen}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls={
              deviceType.isDesktop ? "sidebar-navigation" : "mobile-navigation"
            }
            className={cn(
              "md:flex hidden hover:text-brand-gold w-10 h-10 items-center justify-center",
              isOnPage.menu &&
                !isScrolled &&
                "text-brand-cream bg-brand-navy hover:bg-brand-header",
            )}
          />

          {/* Burger button for mobile */}
          <BurgerButton
            isOpen={isMenuOpen}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls={
              deviceType.isDesktop ? "sidebar-navigation" : "mobile-navigation"
            }
            className={cn(
              "md:hidden hover:text-brand-gold w-10 h-10 flex items-center justify-center",
              isOnPage.menu &&
                !isScrolled &&
                "text-brand-cream bg-brand-navy hover:bg-brand-header",
            )}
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
            }}
            className="font-[900] font-display text-xl xs:text-2xl tracking-wide "
            aria-label="Back to home page"
          >
            {isLogoDisplayed() && (
              <ImageOptimized
                src={simpleLogoWebp}
                fallbackSrc={simpleLogo}
                alt="Bleu Provence Logo"
                className={cn(
                  "h-8 xs-xs:h-10 md:h-12 w-auto md:-translate-y-1",
                  isHeaderLogoWhite()
                    ? "invert-[.97] sepia-[.1] saturate-[.02] hue-rotate-[49deg] brightness-[1.14] contrast-100"
                    : "",
                )}
                width={400}
                height={200}
              />
            )}
            <span className="sr-only">Home page</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:gap-3">
          <a
            href={RESY_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonBase,
              "text-xs px-[10px] xs-xs:text-sm md:text-base xs-xs:px-4 h-full gap-1 bg-brand-gold text-brand-navy shadow-lg shadow-brand-gold/30 hover:-translate-y-0.5 hover:text-white",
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
            className={cn(
              buttonBase,
              "hidden sm-sm:flex text-sm md:text-base gap-1 border border-brand-gold bg-transparent text-brand-cream hover:-translate-y-0.5 hover:bg-brand-gold/10 md:shrink-0",
              isOnPage.menu && !isScrolled && "text-brand-navy",
            )}
          >
            Shop Wine
            <SquareArrowOutUpRight
              className="h-3 w-3 mt-0.5"
              aria-hidden="true"
            />
          </a>
          {pathname !== "/giftcard" && (
            <a
              href="https://www.toasttab.com/bleu-provence/giftcards"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonBase,
                "text-xs xs-xs:text-sm md:text-base hidden sm:flex gap-1 border border-brand-gold bg-brand-navy text-brand-cream hover:-translate-y-0.5 hover:bg-brand-gold/10 md:shrink-0",
                !isScrolled &&
                  (isOnPage.home ||
                    isOnPage.farm ||
                    isOnPage.spaces ||
                    isOnPage.newsletter) &&
                  "bg-transparent",
                !isScrolled && isOnPage.home && "flex",
              )}
            >
              Gift Card
              <SquareArrowOutUpRight
                className="h-3 w-3 mt-0.5"
                aria-hidden="true"
              />
            </a>
          )}
        </div>
      </div>

      {/* Navigation - only mount the relevant variant for current viewport */}
      {deviceType.isDesktop || deviceType.isTablet ? (
        <Navigation
          isTopbarSliderVisible={isTopbarSliderVisible}
          isOpen={isMenuOpen}
          onClose={closeMenu}
          variant="sidebar"
          handleNav={handleNav}
        />
      ) : (
        isMenuOpen && (
          <Navigation
            isTopbarSliderVisible={isTopbarSliderVisible}
            isOpen={isMenuOpen}
            onClose={closeMenu}
            variant="mobile"
            handleNav={handleNav}
          />
        )
      )}

      {/* Overlay to close the sidebar when clicking outside */}
      {isMenuOpen && (deviceType.isDesktop || deviceType.isTablet) && (
        <div
          className={cn(
            "fixed z-30 bg-black/50 md:block hidden",
            isTopbarSliderVisible ? "top-10 inset-x-0 bottom-0" : "inset-0",
          )}
          role="presentation"
          onClick={closeMenu}
        />
      )}
    </header>
  );
};
