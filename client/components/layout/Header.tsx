import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { SquareArrowOutUpRight } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Navigation } from "./Navigation";
import { BurgerButton } from "./BurgerButton";
import { buttonBase } from "@/constants/buttonStyles";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { RESY_LINK } from "@/constants/contact";
import simpleLogo from "../../assets/images/Bleu-Provence-simple-logo.png";
import simpleLogoWebp from "../../assets/images/Bleu-Provence-simple-logo.webp";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { hash, pathname } = useLocation();
  const navigate = useNavigate();

  const scrollToId = (id: string) => {
    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleNav = (href: string) => {
    if (href.includes("#")) {
      const sectionId = href.split("#")[1];

      if (pathname !== "/") {
        localStorage.setItem("scrollToSection", sectionId);
        navigate("../");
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

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500 h-[75px] bg-brand-header",
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-4 lg:px-8">
        <div className="flex items-center gap-1 sm-sm:gap-2 md:gap-3">
          {/* Burger button for tablet/desktop */}
          <BurgerButton
            isOpen={isMenuOpen}
            onClick={toggleMenu}
            className="md:flex hidden hover:text-brand-gold"
          />

          {/* Burger button for mobile */}
          <BurgerButton
            isOpen={isMenuOpen}
            onClick={toggleMenu}
            className="md:hidden hover:text-brand-gold"
          />

          <Link
            to="/"
            onClick={(e) => {
              e.preventDefault();
              closeMenu();
              if (pathname !== "/") {
                localStorage.setItem("scrollToSection", "home");
                navigate("../");
              } else {
                scrollToId("home");
              }
            }}
            className="font-[900] font-display text-xl xs:text-2xl tracking-wide text-brand-cream"
          >
            <ImageOptimized
              src={simpleLogoWebp}
              fallbackSrc={simpleLogo}
              alt="Bleu Provence Logo"
              className="h-10 md:h-12 w-auto md:-translate-y-1"
            />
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
            )}
          >
            {/* <span className="hidden md:inline lg:hidden">Shop Wine</span> */}
            <span className="hidden xs-sm:inline sm:hidden">Shop Wine</span>
            <span className="hidden xs:hidden sm:inline">Shop Wine Online</span>
            <SquareArrowOutUpRight
              className="h-3 w-3 mt-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>

      {/* Navigation Mobile */}
      <Navigation
        isOpen={isMenuOpen}
        onClose={closeMenu}
        variant="mobile"
        handleNav={handleNav}
      />

      {/* Navigation Sidebar (Tablet/Desktop) */}
      <Navigation
        isOpen={isMenuOpen}
        onClose={closeMenu}
        variant="sidebar"
        handleNav={handleNav}
      />

      {/* Overlay pour fermer la sidebar au click en dehors */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:block hidden"
          onClick={closeMenu}
        />
      )}
    </header>
  );
};
