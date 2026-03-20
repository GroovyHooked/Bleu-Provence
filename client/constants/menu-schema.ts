import { homeSchema } from "./business-schema";
/**
 * Generates the Schema.org JSON-LD @graph for the Menu page.
 */
export function generateMenuSchema(menuData: any) {
  if (!menuData || !menuData.sections) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [

      // ───────────────────────────────────────────
      // 1. Menu (main section of the page)
      // ───────────────────────────────────────────
      {
        "@type": "Menu",
        "@id": "https://www.bleuprovencenaples.com/menu#menu",
        name: "Dinner Menu",
        description:
          "Bleu Provence dinner menu featuring refined Provençal cuisine, farm-to-table dishes, and seasonal specialties.",
        inLanguage: "en-US",
        mainEntityOfPage: "https://www.bleuprovencenaples.com/menu",

        // ── Link to the restaurant by reference ──
        isPartOf: {
          "@id": "https://www.bleuprovencenaples.com/#organization"
        },

        // ── Sections ──
        hasMenuSection: menuData.sections.map((section: any) => ({
          "@type": "MenuSection",
          name: section.title,
          hasMenuItem: (section.items || []).map((item: any) => {
            const menuItem: any = {
              "@type": "MenuItem",
              name: item.name,
              description: item.description
            };

            // Parse price safely
            if (
              typeof item.price === "string" &&
              item.price.trim().startsWith("$")
            ) {
              const parsed = parseFloat(
                item.price.replace(/[^0-9.]/g, "")
              );
              if (!isNaN(parsed)) {
                menuItem.offers = {
                  "@type": "Offer",
                  price: parsed,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock"
                };
              }
            }

            return menuItem;
          })
        }))
      },

      // ───────────────────────────────────────────
      // 2. Restaurant (light reference only)
      // ───────────────────────────────────────────
      {
        "@type": "Restaurant",
        "@id": "https://www.bleuprovencenaples.com/#restaurant",
        name: "Bleu Provence",
        url: "https://www.bleuprovencenaples.com",
        hasMenu: {
          "@id": "https://www.bleuprovencenaples.com/menu#menu"
        },
        telephone: homeSchema["@graph"][1].telephone,
        priceRange: homeSchema["@graph"][2].priceRange,
        address: homeSchema["@graph"][1].address,
        servesCuisine: homeSchema["@graph"][2].servesCuisine,
        image: homeSchema["@graph"][1].image,
      },

      // ───────────────────────────────────────────
      // 3. BreadcrumbList
      // ───────────────────────────────────────────
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.bleuprovencenaples.com/menu#breadcrumb",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.bleuprovencenaples.com"
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Menu",
            item: "https://www.bleuprovencenaples.com/menu"
          }
        ]
      }
    ]
  };
}
