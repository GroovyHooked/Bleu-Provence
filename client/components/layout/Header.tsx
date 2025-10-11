import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#our-story" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Wine", href: "#wine" },
  { label: "Reservation", href: "#reservation" },
];

const buttonBase =
  "inline-flex items-center justify-center rounded-full px-4 py-2 md:px-4 lg:px-5 md:py-2 lg:py-2.5 text-sm font-semibold tracking-wide transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
            className="font-[900] font-display text-2xl tracking-wide text-brand-cream"
          >
            Bleu Provence
          </a>
        </div>

        <nav className="hidden items-center gap-4 lg:gap-10 text-sm font-medium text-brand-cream md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "font-2xl group relative transition duration-300 hover:text-brand-gold",
                isScrolled ? "text-white" : "text-header",
              )}
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-1 h-px scale-x-0 bg-brand-gold transition duration-300 group-hover:scale-x-100" />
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
            <span className="hidden md:inline lg:hidden">Wine</span>
            <span className="hidden lg:inline">Shop Wine Online</span>
            <span className="md:hidden">Wine</span>
          </a>
        </div>

        <a
          href="https://resy.com/cities/naples-fl/venues/bleu-provence"
          target="_blank"
          id="resyButton-CMCviHKoTuhiAdDmshZJu"
          className={cn(
            buttonBase,
            "bg-brand-gold text-brand-header shadow-lg shadow-brand-gold/40 hover:-translate-y-0.5 md:hidden",
          )}
        >
          Book a Table
        </a>
      </div>

      <div
        className={cn(
          "md:hidden",
          isMenuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0",
        )}
      >
        <div
          className={cn(
            "space-y-6 bg-brand-header/98 px-6 pb-10 pt-4 text-brand-cream shadow-xl transition duration-500 bg-brand-header",
            // isScrolled
            //   ? "bg-brand-header/60 backdrop-blur-lg"
            //   : "bg-brand-header",
          )}
        >
          <nav className="flex flex-col space-y-4 text-lg">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="transition duration-300 hover:text-brand-gold"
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
              className={cn(buttonBase, "bg-brand-gold text-brand-header")}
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
