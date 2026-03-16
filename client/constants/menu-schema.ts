/**
 * Generates the Schema.org JSON-LD object for the Menu.
 * @param menuData The raw menu data from the JSON file.
 * @returns The JSON-LD object representing the Menu.
 */
export function generateMenuSchema(menuData: any) {
  if (!menuData || !menuData.sections) {
    return null;
  }

  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": "https://www.bleuprovencenaples.com/menu#menu",
    name: "Dinner Menu",
    hasMenuSection: menuData.sections.map((section: any) => ({
      "@type": "MenuSection",
      name: section.title,
      hasMenuItem: (section.items || []).map((item: any) => {
        const menuItem: any = {
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
        };

        // Attempt to parse price
        let priceValue: string | null = null;
        if (typeof item.price === 'string') {
          // Remove non-numeric characters except dot, but keep in mind some prices are just text
          // If it starts with $, it's likely a price.
          if (item.price.trim().startsWith('$')) {
            priceValue = item.price.replace(/[^0-9.]/g, '');
          }
        }

        if (priceValue && !isNaN(parseFloat(priceValue))) {
          menuItem.offers = {
            "@type": "Offer",
            price: priceValue,
            priceCurrency: "USD"
          };
        }

        return menuItem;
      })
    }))
  }
}
