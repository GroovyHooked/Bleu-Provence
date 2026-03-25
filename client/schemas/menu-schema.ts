/**
 * Generates the Schema.org JSON-LD @graph for the Menu page.
 */
export function generateMenuSchema(menuData: any) {
  if (!menuData?.sections) return null;

  return {
    "@context": "https://schema.org",
    "@graph": [
      // ───────────────────────────────────────────
      // 1. WebSite
      // ───────────────────────────────────────────
      {
        "@type": "WebSite",
        "@id": "https://www.bleuprovencenaples.com/#website",
        name: "Bleu Provence",
        url: "https://www.bleuprovencenaples.com",
        publisher: { "@id": "https://www.bleuprovencenaples.com/#organization" },
        inLanguage: "en-US"
      },

      // ───────────────────────────────────────────
      // 2. Restaurant
      // ───────────────────────────────────────────
      {
        "@type": "Restaurant",
        "@id": "https://www.bleuprovencenaples.com/#restaurant",
        name: "Bleu Provence",
        url: "https://www.bleuprovencenaples.com",
        servesCuisine: [
          "French",
          "Provençal",
          "Mediterranean",
          "French Bistro"
        ],
        priceRange: "$$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "1234 8th Street South",
          addressLocality: "Naples",
          addressRegion: "FL",
          postalCode: "34102",
          addressCountry: "US"
        },
        telephone: "+12392618239",
        hasMenu: { "@id": "https://www.bleuprovencenaples.com/menu#menu" },
        image: [
          { 
            "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9#hero-image-16x9",
            url: "https://www.bleuprovencenaples.com"
          },
          { 
            "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3#hero-image-4x3",
            url: "https://www.bleuprovencenaples.com"
          },
          { 
            "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1#hero-image-1x1",
            url: "https://www.bleuprovencenaples.com"
          }
        ]
      },

      // ───────────────────────────────────────────
      // 3. Menu
      // ───────────────────────────────────────────
      {
        "@type": "Menu",
        "@id": "https://www.bleuprovencenaples.com/menu#menu",
        name: "Dinner Menu",
        description:
          "Bleu Provence dinner menu featuring refined Provençal cuisine, farm-to-table dishes, and seasonal specialties.",
        inLanguage: "en-US",
        mainEntityOfPage: {
          "@id": "https://www.bleuprovencenaples.com/menu#webpage" 
        },
        hasMenuSection: menuData.sections.map((section) => {
          const menuSection: any = {
            "@type": "MenuSection",
            "@id": `https://www.bleuprovencenaples.com/menu#section-${section.id}`,
            name: section.title,
          };
          if (section.subtitle) menuSection.description = section.subtitle;

          menuSection.hasMenuItem = (section.items || []).map((item: any) => {
            const menuItem: any = {
              "@type": "MenuItem",
              name: item.name,
            };

            if (item.description) menuItem.description = item.description;
            if (item.nameFr) menuItem.alternateName = item.nameFr;
            if (item.glutenFree) menuItem.suitableForDiet = "https://schema.org/GlutenFreeDiet";

            // Single price (string)
            if (typeof item.price === "string" && item.price.trim().startsWith("$")) {
              const parsed = parseFloat(item.price.replace(/[^0-9.]/g, ""));
              if (!isNaN(parsed)) {
                menuItem.offers = {
                  "@type": "Offer",
                  price: parsed,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock"
                };
              }
            }

            // Multiple prices (array)
            if (Array.isArray(item.price)) {
              menuItem.offers = item.price
                .map((p: string) => {
                  // Extract the price after the $ symbol
                  const priceMatch = p.match(/\$([\d.]+)/);
                  const parsed = priceMatch ? parseFloat(priceMatch[1]) : NaN;
                  // Extract the name by removing the "$XX.XX" part
                  const name = p.replace(/\$[\d.]+/, "").trim();
                  return !isNaN(parsed) ? {
                    "@type": "Offer",
                    name: name,
                    price: parsed,
                    priceCurrency: "USD",
                    availability: "https://schema.org/InStock"
                  } : null;
                })
                .filter(Boolean);
            }

            return menuItem;
          });
          return menuSection;
        })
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
      // 4. Webpage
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
