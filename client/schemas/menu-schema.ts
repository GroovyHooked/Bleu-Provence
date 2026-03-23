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
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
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
        }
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
      },
      // ───────────────────────────────────────────
      // 3. Webpage
      // ───────────────────────────────────────────
      {
        "@type": "WebPage",
        "@id": "https://www.bleuprovencenaples.com/menu#webpage",
        name: "Bleu Provence Menu",
        url: "https://www.bleuprovencenaples.com/menu",
        description: "Bleu Provence dinner menu featuring refined Provençal cuisine, farm-to-table dishes, and seasonal specialties.",
        inLanguage: "en-US",
        isPartOf: {
          "@id": "https://www.bleuprovencenaples.com/#website"
        },
        about: {
          "@id": "https://www.bleuprovencenaples.com/menu#menu"
        },
        mainEntity: {
          "@id": "https://www.bleuprovencenaples.com/menu#menu"
        },
        breadcrumb: {
          "@id": "https://www.bleuprovencenaples.com/menu#breadcrumb"
        }
      }
    ]
  };
}
