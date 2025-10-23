import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import "/client/menu-styles.css";
import { Sparkles, Utensils } from "lucide-react";
import menuData from "@/data/menu.json";
import { MenuSection } from "@/components/layout/MenuSection";
import { BackToTopButton } from "@/components/ui/BackToTopButton";

export default function Menu() {
  useDocumentHead({
    title: "Menu Bleu Provence | French Cuisine & Provence Specialties | Naples FL",
    description:
      "Explore our authentic French menu at Bleu Provence. Farm-to-table Provence cuisine, fresh seafood, artisanal dishes, and extensive wine pairings in Naples, Florida.",
    keywords:
      "French restaurant menu, Provence cuisine, farm-to-table Naples, French bistro menu, seafood menu, wine pairing, traditional French dishes, Bleu Provence menu",
  });

  return (
      <PageLayout mainClassName="bg-brand-cream/70">
        <div className="space-y-8 flex flex-col items-center mt-8">
          <Reveal className="inline-flex gap-2 rounded-full border border-brand-navy/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.3em] uppercase text-brand-gold/90 w-[230px]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <p className="text-brand-navy">Bleu Provence</p>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </Reveal>
            <h1 className="sr-only">Menu Bleu Provence - Authentic French Cuisine in Naples, Florida</h1>
        </div>

        {/* Menu Content */}
        <section className="bg-brand-cream/80 py-10">
          <div className="mx-auto max-w-4xl px-4 md:px-8">
            <Reveal className="mx-auto max-w-3xl text-center mb-16">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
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
                  <div className="flex md:flex-wrap md:justify-center gap-2 md:gap-3 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                    {(menuData.menu ?? []).map((section) => (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="inline-flex items-center shrink-0 rounded-full border border-brand-gold/30 bg-white/70 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium text-brand-navy transition hover:bg-brand-gold/10 hover:text-brand-gold"
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(section.id)?.scrollIntoView({
                            behavior: "smooth",
                          });
                        }}
                      >
                        {section?.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              {/* Menu Sections */}
            </Reveal>
            {(menuData.sections ?? []).map((section) => {
              return (
                <div
                  key={section?.id}
                  id={section?.id}
                  className="scroll-mt-[85px]"
                >
                  <MenuSection {...section} />
                </div>
              );
            })}
            {/* Menu Footer */}
            <Reveal className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-brand-cream/90 p-8 text-center text-brand-navy shadow-inner shadow-brand-gold/10 md:flex-row md:text-left">
              <div className="max-w-xl space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/90">
                  Culinary Experience
                </p>
                <p className="text-lg font-medium text-brand-navy">
                  Our menu changes seasonally to showcase the freshest
                  ingredients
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
  );
}
