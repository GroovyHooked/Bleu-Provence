import { useEffect, useRef, useState } from "react";
import { Menu, X, SquareArrowOutUpRight } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Our Story", href: "/#our-story" },
  { label: "Philosophy", href: "/#philosophy" },
  { label: "Wine", href: "/#wine" },
  { label: "Menu", href: "/menu" },
  { label: "Gift Cards", href: "/giftcard" },
  { label: "Farm", href: "/farm" },
  { label: "Spaces", href: "/spaces" },
];

const buttonBase =
  "inline-flex items-center justify-center rounded-full px-4 py-2 md:px-4 lg:px-5 md:py-2 lg:py-2.5 text-sm font-semibold tracking-wide transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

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
        <div className="flex items-center gap-3">
          {/* Burger button visible on tablet/desktop */}
          <button
            type="button"
            onClick={toggleMenu}
            className="rounded-full bg-white/10 p-2 text-brand-cream transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold md:flex hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
          {/*=========== END =============== */}

          {/* Burger button for mobile only */}
          <button
            type="button"
            onClick={toggleMenu}
            className="rounded-full bg-white/10 p-2 text-brand-cream transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
          {/*=========== END =============== */}

          <a
            href="/"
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
            Bleu Provence
          </a>
        </div>

        <div className="hidden items-center gap-2 lg:gap-3 xs-xs:flex">
          <a
            href="https://resy.com/cities/naples-fl/venues/bleu-provence"
            target="_blank"
            id="resyButton-CMCviHKoTuhiAdDmshZJu"
            className={cn(
              buttonBase,
              "gap-1 bg-brand-gold text-brand-header shadow-lg shadow-brand-gold/30 hover:-translate-y-0.5 hover:text-white",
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

      {/* ========== Menu MOBILE =========== */}
      <div
        className={cn(
          "md:hidden",
          isMenuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0",
        )}
      >
        <div className="space-y-6 bg-brand-header/98 px-6 pb-10 pt-4 text-brand-cream shadow-xl transition duration-500 bg-brand-header">
          <nav className="flex flex-col space-y-4 text-lg">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  closeMenu();
                  handleNav(item.href);
                }}
                className="transition duration-300 hover:text-brand-gold text-white font-normal"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-3">
            <a
              href="https://resy.com/cities/naples-fl/venues/bleu-provence"
              target="_blank"
              id="resyButton-CMCviHKoTuhiAdDmshZJu"
              onClick={closeMenu}
              className={cn(
                buttonBase,
                "gap-2 bg-brand-gold text-brand-header hover:text-white",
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
              onClick={closeMenu}
              className={cn(
                buttonBase,
                "gap-2 border border-brand-gold text-brand-cream",
              )}
            >
              Shop Wine Online
              <SquareArrowOutUpRight
                className="h-3 w-3 mt-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* ========== Sidebar TABLET/DESKTOP =========== */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-80 bg-brand-header transition-transform duration-300 md:block hidden",
          isMenuOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header de la sidebar avec bouton de fermeture */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="font-[900] font-display text-2xl text-brand-cream">
              Menu
            </h2>
            <button
              type="button"
              onClick={closeMenu}
              className="rounded-full bg-white/10 p-2 text-brand-cream transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation items */}
          <nav className="flex-1 p-6">
            <div className="space-y-4">
              {navItems.map((item, index) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    closeMenu();
                    handleNav(item.href);
                  }}
                  className="block text-lg font-normal transition duration-300 hover:text-brand-gold text-white py-2"
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Boutons en bas de la sidebar */}
          <div className="p-6 border-t border-white/10">
            <div className="space-y-3">
              <a
                href="https://resy.com/cities/naples-fl/venues/bleu-provence"
                target="_blank"
                id="resyButton-CMCviHKoTuhiAdDmshZJu"
                onClick={closeMenu}
                className={cn(
                  buttonBase,
                  "gap-2 bg-brand-gold text-brand-header hover:text-white w-full justify-center",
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
                onClick={closeMenu}
                className={cn(
                  buttonBase,
                  "gap-2 border border-brand-gold text-brand-cream hover:bg-brand-gold/10 w-full justify-center",
                )}
              >
                Shop Wine Online
                <SquareArrowOutUpRight
                  className="h-3 w-3 mt-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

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
