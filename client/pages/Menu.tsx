import { useMemo, memo, useEffect } from "preact/compat";
import { Link } from "react-router-dom";
import { Utensils, RefreshCw } from "lucide-react";
import { PageLayout, useTopbarSlider } from "@/components/layout/PageLayout";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { MenuSection } from "@/components/layout/MenuSection";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import "@/menu-styles.css";
import { useUmami } from "@/hooks/useUmami";
import { generateMenuSchema } from "@/lib/menu-schema";
import { signal } from "@preact/signals";
import menuDataJson from "@/data/menu.json";

// Dynamic menu data fetch (init with local JSON)
const menuDataSignal = signal<any>(menuDataJson);

// Memoized navigation component to prevent unnecessary re-renders
const MenuNavigation = memo(({ menu }: { menu: any[] }) => {
  const { trackEvent } = useUmami();
  return (
    <div className="flex md:flex-wrap md:justify-center gap-2 md:gap-3 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
      {(menu ?? []).map((section) =>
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
            rel="noopener noreferrer"
            onClick={() => trackEvent("ui_menu_click_book_table")}
            className="inline-flex gap-2 items-center shrink-0 rounded-full border border-brand-gold/30 bg-white/70 px-3 py-1.5 md:px-4 md:py-2 text-sm font-medium text-brand-navy transition hover:bg-brand-gold/10 hover:text-brand-gold"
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
  const isAdmin =
    typeof window !== "undefined" && localStorage.getItem("admin") === "true";

  useEffect(() => {
    // Fetch menu data if not already loaded (skip in dev to avoid source fetching)
    if (!import.meta.env.DEV && !menuDataSignal.value) {
      fetch("/api/menu")
        .then((res) => res.json())
        .then((data) => {
          menuDataSignal.value = data;
        })
        .catch((err) => console.error("Failed to load menu", err));
    }
  }, []);

  const menuData = menuDataSignal.value;
  const menuSchema = useMemo(
    () => (menuData ? generateMenuSchema(menuData) : {}),
    [menuData],
  );

  const handlePurge = async () => {
    if (!confirm("Purge 'menu' cache?")) return;
    try {
      const res = await fetch("/api/revalidate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tag: "menu" }),
      });
      const json = await res.json();
      if (json.success) {
        alert("Purged 'menu' tag successfully!");
        // Re-fetch to update local view
        const dataRes = await fetch("/api/menu?t=" + Date.now());
        menuDataSignal.value = await dataRes.json();
      } else {
        alert("Purge failed: " + JSON.stringify(json));
      }
    } catch (e) {
      alert("Error purging: " + e);
    }
  };

  useDocumentHead({
    title:
      "Menu Bleu Provence | French Cuisine & Provence Specialties | Naples FL",
    description:
      "Explore our authentic French menu at Bleu Provence. Farm-to-table Provence cuisine, fresh seafood, artisanal dishes, and extensive wine pairings in Naples, Florida.",
    canonical: "/menu",
    jsonLd: menuSchema,
  });

  // Memoize sections to prevent re-rendering when isTopbarSliderVisible changes
  const memoizedSections = useMemo(() => {
    if (!menuData) return null;
    return (menuData.sections ?? []).map((section: any) => {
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
  }, [isTopbarSliderVisible, menuData]);

  if (!menuData) {
    return (
      <PageLayout mainClassName="bg-brand-cream/70">
        <section className="min-h-screen flex items-center justify-center pt-20">
          <div className="text-brand-navy animate-pulse">Loading Menu...</div>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      <h1 className="sr-only">
        Menu Bleu Provence - Authentic French Cuisine in Naples, Florida
      </h1>

      {/* Admin Purge */}
      {isAdmin && (
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={handlePurge}
            className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-red-700 transition"
          >
            <RefreshCw className="h-4 w-4" /> Purge Menu
          </button>
        </div>
      )}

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
                <MenuNavigation menu={menuData.menu} />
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
  );
}
