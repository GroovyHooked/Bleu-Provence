import { useEffect, useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import "/client/menu-styles.css";
import { Sparkles, Utensils, ChevronUp } from "lucide-react";
import menuData from "@/data/menu.json";
import { MenuSection } from "@/components/layout/MenuSection";


// Reuse button styles from other pages
const buttonPrimary =
  "inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3 font-semibold text-brand-navy shadow-lg shadow-brand-gold/40 transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold hover:text-white";

export default function Menu() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  console.log({ menuData: menuData.sections[0] });
  
  useEffect(() => {
    // Handle scroll for back-to-top button
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  
  useEffect(() => {
    const previousTitle = document.title;

    const ensureMeta = (name: string) => {
      let element = document.querySelector<HTMLMetaElement>(
        `meta[name="${name}"]`,
      );
      let created = false;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
        created = true;
      }
      return { element, created };
    };

    const descriptionMeta = ensureMeta("description");
    const keywordsMeta = ensureMeta("keywords");

    const previousDescription = descriptionMeta.element.getAttribute("content");
    const previousKeywords = keywordsMeta.element.getAttribute("content");

    const description =
      "Explore Bleu Provence's exquisite menu featuring authentic Provençal cuisine, fresh seafood, and French culinary traditions.";
    const keywords =
      "Bleu Provence menu, French cuisine Naples, Provençal dishes, seafood menu, fine dining Naples";

    document.title = "Bleu Provence | Menu";
    descriptionMeta.element.setAttribute("content", description);
    keywordsMeta.element.setAttribute("content", keywords);

    return () => {
      document.title = previousTitle;
      if (previousDescription) {
        descriptionMeta.element.setAttribute("content", previousDescription);
      } else if (descriptionMeta.created) {
        descriptionMeta.element.remove();
      } else {
        descriptionMeta.element.removeAttribute("content");
      }

      if (previousKeywords) {
        keywordsMeta.element.setAttribute("content", previousKeywords);
      } else if (keywordsMeta.created) {
        keywordsMeta.element.remove();
      } else {
        keywordsMeta.element.removeAttribute("content");
      }
    };
  }, []);

  return (
    <>
      <PageLayout mainClassName="bg-brand-cream/70">
        <div className="space-y-8 flex flex-col items-center mt-8">
          <Reveal className="inline-flex gap-2 rounded-full border border-brand-navy/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.3em] uppercase text-brand-gold/90 w-[230px]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <p className="text-brand-navy">Bleu Provence</p>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </Reveal>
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
                    {[
                      { id: "soupes-salades", name: "Soups & Salads" },
                      { id: "appetizers", name: "Appetizers" },
                      { id: "fish-shellfish", name: "Fish & Shellfish" },
                      { id: "slow-cooked", name: "Slow-Cooked" },
                      { id: "grilled-meat", name: "Grilled Meat" },
                      { id: "vegetarian", name: "Vegetarian" },
                      { id: "sides", name: "Sides" },
                      { id: "dessert", name: "Dessert" },
                    ].map((section) => (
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
                        {section.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
            {/* Soupes et Salades */}
            <div id="soupes-salades" className="scroll-mt-[85px]">
              <MenuSection
                title={menuData.sections[0].title}
                subtitle={menuData.sections[0].subtitle}
                items={menuData.sections[0].items}
              />
            </div>
            {/* Entrées */}
            <div id="appetizers" className="scroll-mt-[85px]">
              <MenuSection
                title={menuData.sections[1].title}
                subtitle={menuData.sections[1].subtitle}
                items={menuData.sections[1].items}
              />
            </div>
            {/* Fish and Shellfish */}
            <div id="fish-shellfish" className="scroll-mt-[85px]">
              <MenuSection
                title={menuData.sections[2].title}
                subtitle={menuData.sections[2].subtitle}
                items={menuData.sections[2].items}
              />
            </div>
            {/* Slow-Cooked */}
            <div id="slow-cooked" className="scroll-mt-[85px]">
              <MenuSection
                title={menuData.sections[3].title}
                subtitle={menuData.sections[3].subtitle}
                items={menuData.sections[3].items}
              />
            </div>
            {/* Sautéed and Grilled Meat */}
            <div id="grilled-meat" className="scroll-mt-[85px]">
              <MenuSection
                title={menuData.sections[4].title}
                subtitle={menuData.sections[4].subtitle}
                items={menuData.sections[4].items}
              />
            </div>
            {/* Vegetarian */}
            <div id="vegetarian" className="scroll-mt-[85px]">
              <MenuSection
                title={menuData.sections[5].title}
                subtitle={menuData.sections[5].subtitle}
                items={menuData.sections[5].items}
              />
            </div>
            {/* Sides */}
            <div id="sides" className="scroll-mt-[85px]">
              <MenuSection
                title={menuData.sections[6].title}
                subtitle={menuData.sections[6].subtitle}
                items={menuData.sections[6].items}
              />
            </div>
            {/* Dessert */}
            <div id="dessert" className="scroll-mt-[85px]">
              <MenuSection
                title={menuData.sections[7].title}
                subtitle={menuData.sections[7].subtitle}
                items={menuData.sections[7].items}
              />
            </div>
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
      </PageLayout>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={cn(
          "fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold shadow-lg transition-all duration-300 hover:bg-brand-navy",
          showBackToTop ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-label="Back to top"
      >
        <ChevronUp className="h-6 w-6 text-white" />
      </button>
    </>
  );
}
