import { PAGE_SEO } from "@/constants/seo";
import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  createBreadcrumbSchema,
  createWebPageSchema,
} from "./schema-constants";

const MENU_URL = `${SITE_URL}/menu`;

interface MenuItemData {
  name: string;
  nameFr?: string;
  description?: string;
  price?: string | string[];
  glutenFree?: boolean;
  vegetarian?: boolean;
}

interface MenuSectionData {
  id: string;
  title: string;
  subtitle?: string;
  items?: MenuItemData[];
}

interface MenuNavEntry {
  id: string;
  name: string;
  href?: string;
}

interface MenuData {
  menu?: MenuNavEntry[];
  sections?: MenuSectionData[];
}

/**
 * Generates the Schema.org JSON-LD @graph for the Menu page.
 */
export function generateMenuSchema(menuData: MenuData | null | undefined) {
  if (!menuData?.sections) return null;

  const englishNavNames = new Map(
    (menuData.menu || []).map((entry) => [entry.id, entry.name])
  );

  const menuSections: Record<string, unknown>[] = menuData.sections.map(
    (section) => {
      const englishName = englishNavNames.get(section.id) || section.title;
      const isVegetarianSection = section.id === "vegetarian";

      const menuSection: Record<string, unknown> = {
        "@type": "MenuSection",
        "@id": `${MENU_URL}#section-${section.id}`,
        name: englishName,
      };

      if (
        section.title &&
        section.title.toLowerCase() !== englishName.toLowerCase()
      ) {
        menuSection.alternateName = section.title;
      }
      if (
        section.subtitle &&
        section.subtitle.toLowerCase() !== englishName.toLowerCase()
      ) {
        menuSection.description = section.subtitle;
      }

      menuSection.hasMenuItem = (section.items || []).map((item, idx) => {
        const menuItem: Record<string, unknown> = {
          "@type": "MenuItem",
          "@id": `${MENU_URL}#item-${section.id}-${idx + 1}`,
          name: item.name,
        };

        if (item.description?.trim()) {
          menuItem.description = item.description.trim();
        }
        if (item.nameFr?.trim()) {
          menuItem.alternateName = item.nameFr.trim();
        }

        const diets: string[] = [];
        if (item.glutenFree) diets.push("https://schema.org/GlutenFreeDiet");
        if (item.vegetarian || isVegetarianSection) {
          diets.push("https://schema.org/VegetarianDiet");
        }
        if (diets.length === 1) {
          menuItem.suitableForDiet = diets[0];
        } else if (diets.length > 1) {
          menuItem.suitableForDiet = diets;
        }

        // Single price (string)
        if (
          typeof item.price === "string" &&
          item.price.trim().startsWith("$")
        ) {
          const parsed = parseFloat(item.price.replace(/[^0-9.]/g, ""));
          if (!Number.isNaN(parsed)) {
            menuItem.offers = {
              "@type": "Offer",
              price: parsed,
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            };
          }
        }

        // Multiple prices (array)
        if (Array.isArray(item.price)) {
          const offers = item.price
            .map((p) => {
              const priceMatch = p.match(/\$([\d.]+)/);
              const parsed = priceMatch ? parseFloat(priceMatch[1]) : NaN;
              const name = p.replace(/\$[\d.]+/, "").trim();
              return !Number.isNaN(parsed)
                ? {
                    "@type": "Offer",
                    name,
                    price: parsed,
                    priceCurrency: "USD",
                    availability: "https://schema.org/InStock",
                  }
                : null;
            })
            .filter(Boolean);

          if (offers.length > 0) {
            menuItem.offers = offers;
          }
        }

        return menuItem;
      });

      return menuSection;
    }
  );

  const wineNav = (menuData.menu || []).find((m) => m.id === "wines" && m.href);
  if (wineNav?.href) {
    menuSections.push({
      "@type": "MenuSection",
      "@id": `${MENU_URL}#section-wines`,
      name: "Wine List",
      description:
        "Wine Spectator Grand Award-winning cellar featuring over 3,000 references.",
      url: wineNav.href,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteRef,
      {
        ...restaurantRef,
        hasMenu: {
          "@id": `${MENU_URL}#menu`,
        },
      },
      {
        "@type": "ImageObject",
        "@id": `${MENU_URL}#primaryimage`,
        url: `${SITE_URL}/images/schema/hero/hero-16x9.webp`,
        contentUrl: `${SITE_URL}/images/schema/hero/hero-16x9.webp`,
        width: 1920,
        height: 1080,
        caption: PAGE_SEO.menu.ogImageAlt,
      },
      createWebPageSchema({
        url: MENU_URL,
        name: PAGE_SEO.menu.title,
        description: PAGE_SEO.menu.description,
        mainEntityId: `${MENU_URL}#menu`,
        breadcrumbId: `${MENU_URL}#breadcrumb`,
        primaryImageId: `${MENU_URL}#primaryimage`,
      }),
      {
        "@type": "Menu",
        "@id": `${MENU_URL}#menu`,
        name: "Bleu Provence Dinner Menu",
        description:
          "Authentic French and Provençal dinner menu featuring soups, salads, appetizers, seafood, slow-cooked and grilled meats, vegetarian creations, desserts, and our Wine Spectator Grand Award wine list.",
        url: MENU_URL,
        inLanguage: "en-US",
        image: {
          "@id": `${MENU_URL}#primaryimage`,
        },
        mainEntityOfPage: {
          "@id": `${MENU_URL}#webpage`,
        },
        hasMenuSection: menuSections,
      },
      createBreadcrumbSchema(`${MENU_URL}#breadcrumb`, [
        { name: "Home", item: `${SITE_URL}/` },
        { name: "Menu", item: MENU_URL },
      ]),
    ],
  };
}
