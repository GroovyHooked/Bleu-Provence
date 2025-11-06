import { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { SquareArrowOutUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Navigation } from "./Navigation";
import { BurgerButton } from "./BurgerButton";
import { buttonBase } from "@/constants/buttonStyles";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { RESY_LINK } from "@/constants/contact";
import { useIsMobile } from "@/hooks/use-mobile";
import simpleLogo from "../../assets/images/Bleu-Provence-simple-logo-dark.png";
import simpleLogoWebp from "../../assets/images/Bleu-Provence-simple-logo-dark.webp";

export const Header = ({ isTopbarSliderVisible, isOnPageMenu }) => {
  const isMobile = useIsMobile();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(
    typeof window !== "undefined" ? window.innerWidth >= 768 : false,
  );

  const { hash, pathname } = useLocation();
  const navigate = useNavigate();

  const isOnHomePage = () => {
    return location.pathname === "/";
  };

  const isLogoDisplayed = () => {
    if (isOnHomePage() && !isScrolled) {
      return false;
    }
    return true;
  };

  const isHeaderLogoBlue = () => {
    if (!isOnPageMenu() && !isScrolled) {
      return true;
    }
    return false;
  };

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("scroll", onScroll);
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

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

    // Try for ~15 frames (~250ms at 60fps)
    tryScroll(15);
  }, []);

  const handleNav = (href: string) => {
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
  };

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
    const onResize = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      if (desktop) setIsMenuOpen(false);
    };

    window.addEventListener("resize", onResize);
    onResize();

    return () => {
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.classList.toggle("overflow-hidden", isMenuOpen);
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);
  console.log(location.pathname);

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
        location.pathname === "/menu" &&
          !isScrolled &&
          "border-b-[0.5px] border-brand-navy",
        location.pathname === "/giftcard" &&
          !isScrolled &&
          "border-b-[0.5px] border-brand-gold",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <div className="flex items-center gap-1 sm-sm:gap-2 md:gap-3">
          {/* Burger button for tablet/desktop */}
          <BurgerButton
            isOpen={isMenuOpen}
            onClick={toggleMenu}
            aria-expanded={isMenuOpen}
            aria-controls={
              isDesktop ? "sidebar-navigation" : "mobile-navigation"
            }
            className={cn(
              "md:flex hidden hover:text-brand-gold w-10 h-10 items-center justify-center",
              isOnPageMenu() &&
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
              isDesktop ? "sidebar-navigation" : "mobile-navigation"
            }
            className={cn(
              "md:hidden hover:text-brand-gold w-10 h-10 flex items-center justify-center",
              isOnPageMenu() &&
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
                  "h-10 md:h-12 w-auto md:-translate-y-1",
                  isHeaderLogoBlue()
                    ? "invert-[.97] sepia-[.1] saturate-[.02] hue-rotate-[49deg] brightness-[1.14] contrast-100"
                    : "",
                )}
              />
            )}
            <span className="sr-only">Home page</span>
          </Link>
        </div>

        <div className="hidden items-center gap-2 lg:gap-3 xs:flex">
          <a
            href={RESY_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonBase,
              "gap-1 bg-brand-gold text-brand-navy shadow-lg shadow-brand-gold/30 hover:-translate-y-0.5 hover:text-white",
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
              "hidden sm-sm:flex gap-1 border border-brand-gold bg-transparent text-brand-cream hover:-translate-y-0.5 hover:bg-brand-gold/10 md:shrink-0",
              isOnPageMenu() && !isScrolled && "text-brand-navy",
            )}
          >
            {/* <span className="hidden md:inline lg:hidden">Shop Wine</span> */}
            <span className="hidden xs-sm:inline">Shop Wine</span>
            {/* <span className="hidden xs:hidden sm:inline">Shop Wine Online</span> */}
            <SquareArrowOutUpRight
              className="h-3 w-3 mt-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href="https://www.toasttab.com/bleu-provence/giftcards"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonBase,
              "hidden sm:flex gap-1 border border-brand-gold bg-brand-navy text-brand-cream hover:-translate-y-0.5 hover:bg-brand-gold/10 md:shrink-0",
              !isScrolled &&
                (isOnHomePage() ||
                  location.pathname === "/farm" ||
                  location.pathname === "/spaces" ||
                  location.pathname === "/newsletter") &&
              "bg-transparent",
              !isScrolled && isOnHomePage() && "flex"
            )}
          >
            Gift Card
            <SquareArrowOutUpRight
              className="h-3 w-3 mt-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Navigation - only mount the relevant variant for current viewport */}
      {isDesktop ? (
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
            isOpen={isMenuOpen}
            onClose={closeMenu}
            variant="mobile"
            handleNav={handleNav}
          />
        )
      )}

      {/* Overlay pour fermer la sidebar au click en dehors */}
      {isMenuOpen && isDesktop && (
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
