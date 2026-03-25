export const recipesSchema = {
  "@context": "https://schema.org",
  "@graph": [

    // ───────────────────────────────────────────
    // 1. CollectionPage
    // ───────────────────────────────────────────
    {
      "@type": "CollectionPage",
      "@id": "https://www.bleuprovencenaples.com/recipes/#page",
      name: "Recipes from Bleu Provence",
      description:
        "Discover exclusive Provençal recipes from Bleu Provence — authentic French classics shaped by savoir-faire, seasonal harvests, and a family legacy since 1999.",
      url: "https://www.bleuprovencenaples.com/recipes",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#website"
      },
      about: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      mainEntity: {
        "@id": "https://www.bleuprovencenaples.com/recipes/#list"
      }
    },

    // ───────────────────────────────────────────
    // 2. ItemList
    // ───────────────────────────────────────────
    {
      "@type": "ItemList",
      "@id": "https://www.bleuprovencenaples.com/recipes/#list",
      name: "Bleu Provence Recipes",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: 3,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Lysielle's Provençal Ratatouille",
          url: "https://www.bleuprovencenaples.com/recipes/lysielle-provencal-ratatouille"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Lysielle's Classic Quiche Lorraine",
          url: "https://www.bleuprovencenaples.com/recipes/lysielle-classic-quiche-lorraine"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Artisanal Black Olive Provençal Tapenade",
          url: "https://www.bleuprovencenaples.com/recipes/artisanal-black-olive-provencal-tapenade"
        }
      ]
    },

    // ───────────────────────────────────────────
    // 3. Restaurant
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
    // 4. BreadcrumbList
    // ───────────────────────────────────────────
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.bleuprovencenaples.com/recipes/#breadcrumb",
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
          name: "Recipes",
          item: "https://www.bleuprovencenaples.com/recipes"
        }
      ]
    }
  ]
};
