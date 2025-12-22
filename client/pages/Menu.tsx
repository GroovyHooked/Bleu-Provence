import { useMemo, memo } from "preact/compat";
import { Link } from "react-router-dom";
import { SquareArrowOutUpRight, Utensils } from "lucide-react";
import { PageLayout, useTopbarSlider } from "@/components/layout/PageLayout";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { MenuSection } from "@/components/layout/MenuSection";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import menuData from "@/data/menu.json";
import "@/menu-styles.css";
import { useUmami } from "@/hooks/useUmami";
import { useJsonLd } from "@/hooks/useJsonLd";
import { generateMenuSchema } from "@/lib/menu-schema";

// Memoized navigation component to prevent unnecessary re-renders
const MenuNavigation = memo(() => {
  const { trackEvent } = useUmami();
  return (
    <div className="flex md:flex-wrap md:justify-center gap-2 md:gap-3 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
      {(menuData.menu ?? []).map((section) =>
        !section.href ? (
          <Link
            key={section.id}
            to={`#${section.id}`}
            className="inline-flex items-center shrink-0 rounded-full border border-brand-gold/30 bg-white/70 px-3 py-1.5 md:px-4 md:py-2 text-sm font-medium text-brand-navy transition hover:bg-brand-gold/10 hover:text-brand-gold"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(section.id)?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            {section.name}
          </Link>
        ) : (
          <a
            key={section.id}
            href={section.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('ui_menu_click_book_table')}
            className="inline-flex gap-2 items-center shrink-0 rounded-full border border-brand-gold/30 bg-white/70 px-3 py-1.5 md:px-4 md:py-2 text-sm font-medium text-brand-navy transition hover:bg-brand-gold/10 hover:text-brand-gold"
          >
            {section.name}
            <SquareArrowOutUpRight
              className="h-3 w-3 mt-[3px]"
              aria-hidden="true"
            />
          </a>
        ),
      )}
    </div>
  );
});
(MenuNavigation as any).displayName = "MenuNavigation";

export default function Menu() {
  const { isTopbarSliderVisible } = useTopbarSlider();

  useDocumentHead({
    title:
      "Menu Bleu Provence | French Cuisine & Provence Specialties | Naples FL",
    description:
      "Explore our authentic French menu at Bleu Provence. Farm-to-table Provence cuisine, fresh seafood, artisanal dishes, and extensive wine pairings in Naples, Florida.",
    canonical: "/menu"
  });

  const menuSchema = useMemo(() => generateMenuSchema(menuData), []);
  // useJsonLd(menuSchema);

  // Memoize sections to prevent re-rendering when isTopbarSliderVisible changes
  const memoizedSections = useMemo(() => {
    return (menuData.sections ?? []).map((section) => {
      return (
        <div
          key={section?.id}
          id={section?.id}
          className={cn(
            "scroll-mt-[130px]",
            !isTopbarSliderVisible && "scroll-mt-[90px]",
          )}
        >
          <MenuSection {...section} />
        </div>
      );
    });
  }, [isTopbarSliderVisible]);

  return (
    <>
    <PageLayout mainClassName="bg-brand-cream/70">
      <h1 className="sr-only">
        Menu Bleu Provence - Authentic French Cuisine in Naples, Florida
      </h1>

      {/* Menu Content */}
      <section
        className={cn(
          "bg-brand-cream/80 pb-10 pt-16",
          isTopbarSliderVisible ? "pt-12" : "pt-8",
        )}
      >
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <Reveal className="mx-auto max-w-3xl text-center mb-16">
            <p className="font-architects text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
              Culinary Excellence
            </p>
            <h2 className="mt-4 font-display font-semibold text-3xl text-brand-navy md:text-4xl">
              A Taste of Provence in Every Dish
            </h2>
            <p className="mt-6 text-base leading-relaxed text-brand-navy/80">
              Our menu celebrates the rich culinary traditions of Provence,
              featuring fresh seafood, locally-sourced ingredients, and
              authentic French techniques passed down through generations.
            </p>

            {/* Menu Navigation */}
            <div className="mt-8">
              <p className="text-xs text-brand-navy/60 mb-3 md:hidden">
                Scroll horizontally to see all sections
              </p>
              <div className="relative">
                {/* Gradient indicators for horizontal scroll */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-brand-cream/80 to-transparent z-10 pointer-events-none md:hidden"></div>
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-brand-cream/80 to-transparent z-10 pointer-events-none md:hidden"></div>

                {/* Scrollable container on mobile, flex-wrap on larger screens */}
                <MenuNavigation />
              </div>
            </div>
            {/* Menu Sections */}
          </Reveal>
          {memoizedSections}
          {/* Menu Footer */}
          <Reveal className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-brand-cream/90 p-8 text-center text-brand-navy shadow-inner shadow-brand-gold/10 md:flex-row md:text-left">
            <div className="max-w-xl space-y-3">
              <p className="font-architects text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
                Culinary Experience
              </p>
              <p className="text-lg font-medium text-brand-navy">
                Our menu changes seasonally to showcase the freshest ingredients
              </p>
              <p className="text-sm leading-relaxed text-brand-navy/70">
                For special dietary requirements or allergies, please inform
                your server.
              </p>
            </div>
            <div className="flex items-center gap-4 rounded-full border border-brand-gold/30 bg-white/70 px-6 py-3 text-sm font-semibold text-brand-navy">
              <Utensils
                className="h-5 w-5 text-brand-gold"
                aria-hidden="true"
              />
              Bon Appétit!
            </div>
          </Reveal>
        </div>
      </section>
      <BackToTopButton />
    </PageLayout>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(menuSchema),
      }}
    />
    </>
  );
}
