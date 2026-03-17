export const recipesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://www.bleuprovencenaples.com/recipes#itemList",
  name: "Recettes de Bleu Provence Naples",
  description: "Découvrez nos recettes exclusives inspirées de la Provence et de Naples.",
  url: "https://www.bleuprovencenaples.com/recipes",
  mainEntityOfPage: "https://www.bleuprovencenaples.com/recipes",
  numberOfItems: 3, 
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "Recipe",
        "@id": "https://www.bleuprovencenaples.com/recipes/lysielle-provencal-ratatouille",
        name: "Lysielle's Provençal Ratatouille",
        url: "https://www.bleuprovencenaples.com/recipes/lysielle-provencal-ratatouille",
        image: {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/blog/ratatouille.webp",
          width: 640,
          height: 336
        },
      }
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "Recipe",
        "@id": "https://www.bleuprovencenaples.com/recipes/lysielle-classic-quiche-lorraine",
        name: "Lysielle's Classic Quiche Lorraine",
        url: "https://www.bleuprovencenaples.com/recipes/lysielle-classic-quiche-lorraine",
        image: {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/blog/quiche.webp",
          width: 1440,
          height: 960
        },
      }
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "Recipe",
        "@id": "https://www.bleuprovencenaples.com/recipes/artisanal-black-olive-provencal-tapenade",
        name: "Artisanal Black Olive Provençal Tapenade",
        url: "https://www.bleuprovencenaples.com/recipes/artisanal-black-olive-provencal-tapenade",
        image: {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/blog/artisanal-black-olive-provencal-tapenade.webp",
          width: 1000,
          height: 750
        },
      }
    }
  ]
}