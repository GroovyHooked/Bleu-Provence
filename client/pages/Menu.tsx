import { useMemo, memo } from "preact/compat";
import { Link } from "react-router-dom";
import { Utensils } from "lucide-react";
import { PageLayout, useTopbarSlider } from "@/components/layout/PageLayout";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { PAGE_SEO } from "@/constants/seo";
import { MenuSection } from "@/components/layout/MenuSection";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import menuData from "@/data/menu.json";
import "@/menu-styles.css";
import { useUmami } from "@/hooks/useUmami";
import { generateMenuSchema } from "@/schemas/menu-schema";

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
            className="inline-flex items-center shrink-0 rounded-full border border-brand-navy/15 bg-white/85 px-4 py-2 text-sm font-medium tracking-[0.02em] text-brand-navy shadow-sm transition-all duration-200 hover:border-brand-navy hover:bg-brand-navy hover:text-brand-cream"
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
            rel="noopener noreferrer"
            onClick={() => trackEvent("ui_menu_click_book_table")}
            className="inline-flex gap-2 items-center shrink-0 rounded-full border border-brand-gold/50 bg-brand-gold/10 px-4 py-2 text-sm font-medium tracking-[0.02em] text-brand-navy shadow-sm transition-all duration-200 hover:border-brand-gold hover:bg-brand-gold hover:text-white"
          >
            {section.name}
          </a>
        ),
      )}
    </div>
  );
});
(MenuNavigation as any).displayName = "MenuNavigation";

export default function Menu() {
  const { isTopbarSliderVisible } = useTopbarSlider();

  const menuSchema = useMemo(() => generateMenuSchema(menuData), []);

  useDocumentHead({
    ...PAGE_SEO.menu,
    jsonLd: menuSchema,
  });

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
    <PageLayout mainClassName="bg-brand-cream/70">
      {/* Menu Content */}
      <section
        className={cn(
          "bg-brand-cream/80 pb-10 pt-16",
          isTopbarSliderVisible ? "pt-12" : "pt-8",
        )}
      >
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <Reveal className="mx-auto max-w-3xl text-center mb-16">
            <Breadcrumb
              className="flex justify-center"
              items={[{ label: "Home", to: "/" }, { label: "Menu" }]}
            />
            <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
              <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/80" aria-hidden="true" />
              French Dinner Menu · Old Naples
              <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/80" aria-hidden="true" />
            </p>
            <h1 className="mt-4 font-display font-normal text-3xl leading-[1.18] text-brand-navy md:text-[2.75rem]">
              French Dinner Menu: A Taste of Provence in{" "}
              <em className="italic">Every Dish</em>
            </h1>
            <p className="mt-5 text-[17px] leading-[1.8] text-brand-navy/80">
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
          <Reveal className="mt-16 flex flex-col items-center justify-between gap-6 rounded-2xl border border-brand-gold/25 bg-white/80 p-8 text-center text-brand-navy shadow-editorial md:flex-row md:text-left">
            <div className="max-w-xl space-y-2.5">
              <p className="font-architects inline-flex items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
                <span className="hidden md:inline-block h-px w-6 bg-brand-gold/80" aria-hidden="true" />
                Culinary Experience
              </p>
              <p className="font-display text-xl font-normal text-brand-navy">
                Our menu changes seasonally to showcase the freshest ingredients
              </p>
              <p className="text-[15px] leading-relaxed text-brand-navy/70">
                For special dietary requirements or allergies, please inform
                your server.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-brand-gold/35 bg-brand-cream/80 px-6 py-3 text-sm font-semibold tracking-wide text-brand-navy">
              <Utensils
                className="h-4 w-4 text-bleuProvence-goldAccessible"
                aria-hidden="true"
              />
              Bon Appétit!
            </div>
          </Reveal>
        </div>
      </section>
      <BackToTopButton />
    </PageLayout>
  );
}
