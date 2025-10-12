import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Our Story", href: "/#our-story" },
  { label: "Philosophy", href: "/#philosophy" },
  { label: "Wine", href: "/#wine" },
  { label: "Gift Cards", href: "/giftcard" },
];

const buttonBase =
  "inline-flex items-center justify-center rounded-full px-4 py-2 md:px-4 lg:px-5 md:py-2 lg:py-2.5 text-sm font-semibold tracking-wide transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { hash, pathname } = useLocation();

  useEffect(() => {
    // Check if we have a stored section to scroll to (from another page)
    const storedSection = localStorage.getItem("scrollToSection");
    
    if (storedSection) {
      // Clear the stored section immediately to prevent future unwanted scrolls
      localStorage.removeItem("scrollToSection");
      
      // Find the element and scroll to it
      const element = document.getElementById(storedSection);
      if (element) {
        // Small timeout to ensure the page is fully loaded
        setTimeout(() => {
          // Calculate position with appropriate offset
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - 75;
          const lessOffsetPosition = elementPosition + window.pageYOffset - 30;
          
          window.scrollTo({
            top: storedSection === "home" || storedSection === "wine"
              ? offsetPosition
              : lessOffsetPosition,
            behavior: "smooth",
          });
        }, 100);
      }
    } else if (hash) {
      // Si une ancre existe (ex. : #wine), défiler vers la section correspondante
      const sectionId = hash.replace("#", "");
      const element = document.getElementById(sectionId);
      if (element) {
        // Calculer la position avec un décalage de 75px vers le bas
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - 75;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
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
          <a
            href="#home"
            onClick={(e) => {
              window.location.pathname === "/" ? e.preventDefault() : "";
              const element = document.getElementById("home");
              console.log({ test: window.location.pathname === "/" });
              closeMenu();
              if (element && window.location.pathname === "/") {
                // Calculate position with 75px offset
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition =
                  elementPosition + window.pageYOffset - 75;

                window.scrollTo({
                  top: offsetPosition,
                  behavior: "smooth",
                });
              } else {
                window.location.href = "/";
              }
            }}
            className="font-[900] font-display text-2xl tracking-wide text-brand-cream"
          >
            Bleu Provence
          </a>
        </div>

        {/* ========== Menu DESKTOP =========== */}
        <nav className="hidden items-center gap-4 lg:gap-10 text-sm font-medium text-brand-cream md:flex">
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault(); // Always prevent default to avoid anchor in URL
                
                // Handle navigation with offset for hash links
                if (item.href.includes("#")) {
                  const sectionId = item.href.split("#")[1];
                  
                  // If we're not on the main page, store the section ID and navigate to main page
                  if (window.location.pathname !== "/") {
                    localStorage.setItem("scrollToSection", sectionId);
                    window.location.href = "/";
                    return;
                  }

                  const element = document.getElementById(sectionId);
                  if (element) {
                    // Calculate position with 75px offset
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition =
                      elementPosition + window.pageYOffset - 75;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                } else {
                  // For non-hash links, use regular navigation
                  window.location.href = item.href;
                }
              }}
              className="transition duration-300 hover:text-brand-gold text-white"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:gap-3 md:flex">
          <a
            href="https://resy.com/cities/naples-fl/venues/bleu-provence"
            target="_blank"
            id="resyButton-CMCviHKoTuhiAdDmshZJu"
            className={cn(
              buttonBase,
              "bg-brand-gold text-brand-header shadow-lg shadow-brand-gold/30 hover:-translate-y-0.5 hover:text-white",
            )}
          >
            Book a Table
          </a>
          <a
            href="https://www.bleuprovencefinewines.com/"
            target="_blank"
            className={cn(
              buttonBase,
              "border border-brand-gold bg-transparent text-brand-cream hover:-translate-y-0.5 hover:bg-brand-gold/10 md:shrink-0",
            )}
          >
            <span className="hidden md:inline lg:hidden">Shop Wine</span>
            <span className="hidden lg:inline">Shop Wine Online</span>
            <span className="md:hidden">Shop Wine</span>
          </a>
        </div>
        <a
          href="https://resy.com/cities/naples-fl/venues/bleu-provence"
          target="_blank"
          id="resyButton-CMCviHKoTuhiAdDmshZJu"
          className={cn(
            buttonBase,
            "bg-brand-gold text-brand-header shadow-lg shadow-brand-gold/40 hover:-translate-y-0.5 md:hidden hover:text-white",
          )}
        >
          Book a Table
        </a>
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
                  e.preventDefault(); // Always prevent default to avoid anchor in URL
                  closeMenu();

                  // Handle navigation with offset for hash links
                  if (item.href.includes("#")) {
                    const sectionId = item.href.split("#")[1];
                    
                    // If we're not on the main page, store the section ID and navigate to main page
                    if (window.location.pathname !== "/") {
                      localStorage.setItem("scrollToSection", sectionId);
                      window.location.href = "/";
                      return;
                    }

                    const element = document.getElementById(sectionId);
                    if (element) {
                      // Calculate position with 75px offset
                      const elementPosition =
                        element.getBoundingClientRect().top;
                      const offsetPosition =
                        elementPosition + window.pageYOffset - 75;
                      const lessOffsetPosition =
                        elementPosition + window.pageYOffset - 30;

                      window.scrollTo({
                        top:
                          sectionId === "home" || sectionId === "wine"
                            ? offsetPosition
                            : lessOffsetPosition,
                        behavior: "smooth",
                      });
                    }
                  } else {
                    // For non-hash links, use regular navigation
                    window.location.href = item.href;
                  }
                }}
                className="transition duration-300 hover:text-brand-gold text-white"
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
                "bg-brand-gold text-brand-header hover:text-white",
              )}
            >
              Book a Table
            </a>
            <a
              href="https://www.bleuprovencefinewines.com/"
              target="_blank"
              onClick={closeMenu}
              className={cn(
                buttonBase,
                "border border-brand-gold text-brand-cream",
              )}
            >
              Shop Wine Online
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
