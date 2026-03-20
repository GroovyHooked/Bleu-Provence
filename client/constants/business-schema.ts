export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [

    // ───────────────────────────────────────────────
    // 1. WebSite
    // ───────────────────────────────────────────────
    {
      "@type": "WebSite",
      "@id": "https://www.bleuprovencenaples.com/#website",
      name: "Bleu Provence",
      url: "https://www.bleuprovencenaples.com",
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      inLanguage: "en-US",
    },

    // ───────────────────────────────────────────────
    // 2. Organization + Restaurant (double type)
    // ───────────────────────────────────────────────
    {
      "@type": ["Restaurant", "Organization"],
      "@id": "https://www.bleuprovencenaples.com/#organization",
      name: "Bleu Provence",
      url: "https://www.bleuprovencenaples.com",
      description:
        "Family-owned French bistro in Naples, FL, serving refined Provençal cuisine since 1999. Award-winning wine cellar with over 3,000 references. Ingredients sourced from Sanctuary Organic Farm.",
      slogan:
        "Provence cuisine, farm-to-table dishes, and more than 3,000 terroir wines.",
      foundingDate: "1999-01-01",
      telephone: "+12392618239",
      email: "bleuprovencenaples@hotmail.com",

      // ── Visual identity ──
      logo: {
        "@type": "ImageObject",
        "@id": "https://www.bleuprovencenaples.com/#logo",
        url: "https://www.bleuprovencenaples.com/images/schema/logo.webp",
        width: 748,
        height: 321,
        caption: "Bleu Provence logo"
      },
      image: {
        "@type": "ImageObject",
        "@id": "https://www.bleuprovencenaples.com/#hero-image",
        url: "https://www.bleuprovencenaples.com/images/schema/hero.webp",
        width: 1024,
        height: 683,
        caption: "Provencal fish soup"
      },

      // ── Location ──
      address: {
        "@type": "PostalAddress",
        streetAddress: "1234 8th Street South",
        addressLocality: "Naples",
        addressRegion: "FL",
        postalCode: "34102",
        addressCountry: "US"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 26.1325,
        longitude: -81.7951
      },
      hasMap: "https://g.page/bleuprovencenaples",
      areaServed: {
        "@type": "City",
        name: "Naples",
        "@id": "https://en.wikipedia.org/wiki/Naples,_Florida"
      },

      // ── Opening hours ──
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "https://schema.org/Sunday",
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday"
          ],
          opens: "17:00",
          closes: "21:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "https://schema.org/Friday",
            "https://schema.org/Saturday"
          ],
          opens: "17:00",
          closes: "22:00"
        }
      ],

      // ── Restaurant specific ──
      servesCuisine: [
        "French",
        "Provençal",
        "Mediterranean",
        "French Bistro"
      ],
      menu: "https://www.bleuprovencenaples.com/menu",
      acceptsReservations: true,
      priceRange: "$$$",
      currenciesAccepted: "USD",
      paymentAccepted: "Cash, Credit Card",
      smokingAllowed: false,

      // ── Features / amenities ──
      amenityFeature: [
        {
          "@type": "LocationFeatureSpecification",
          name: "Fine dining ambiance",
          value: true
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Sommelier service",
          value: true
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Wine cellar (3,000+ references)",
          value: true
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Farm-to-table cuisine",
          value: true
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Private event spaces",
          value: true
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Gluten-free options",
          value: true
        },
        {
          "@type": "LocationFeatureSpecification",
          name: "Vegetarian options",
          value: true
        },
      ],

      // ── Reservation ──
      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate:
            "https://resy.com/cities/naples-fl/venues/bleu-provence",
          actionPlatform: [
            "https://schema.org/DesktopWebPlatform",
            "https://schema.org/MobileWebPlatform"
          ]
        },
        result: {
          "@type": "Reservation",
          name: "Table reservation at Bleu Provence"
        }
      },

      // ── Catalog ──
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Bleu Provence Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Private Events & Catering",
              url: "https://www.bleuprovencenaples.com/spaces"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Product",
              name: "Gift Card",
              url: "https://www.bleuprovencenaples.com/giftcard",
              offers: {
                "@type": "AggregateOffer",
                url: "https://www.bleuprovencenaples.com/giftcard",
                priceCurrency: "USD",
                lowPrice: "5",
                highPrice: "500",
                availability: "https://schema.org/InStock"
              }
            }
          }
        ]
      },

      // ── Awards ──
      award: [
        "Wine Spectator Grand Award (2015–2025)",
        "Wine Spectator Best of Award of Excellence (2005–2014)"
      ],

      // ── People ──
      founder: [
        {
          "@type": "Person",
          "@id": "https://www.bleuprovencenaples.com/#jacques-cariot",
          name: "Jacques Cariot",
          givenName: "Jacques",
          familyName: "Cariot",
          jobTitle: "Co-Founder"
        },
        {
          "@type": "Person",
          "@id": "https://www.bleuprovencenaples.com/#lysielle-cariot",
          name: "Lysielle Cariot",
          givenName: "Lysielle",
          familyName: "Cariot",
          jobTitle: "Co-Founder"
        }
      ],
      employee: [
        {
          "@type": "Person",
          "@id": "https://www.bleuprovencenaples.com/#clement-cariot",
          name: "Clément Cariot",
          givenName: "Clément",
          familyName: "Cariot",
          jobTitle: "Owner & Sommelier"
        },
        {
          "@type": "Person",
          "@id": "https://www.bleuprovencenaples.com/#kevin-cariot",
          name: "Kévin Cariot",
          givenName: "Kévin",
          familyName: "Cariot",
          jobTitle: "Owner & General Manager"
        },
        {
          "@type": "Person",
          "@id": "https://www.bleuprovencenaples.com/#gaspard-toulouppe",
          name: "Gaspard Toulouppe",
          givenName: "Gaspard",
          familyName: "Toulouppe",
          jobTitle: "Head Chef"
        }
      ],

      // ── Related entities ──
      department: {
        "@type": "Store",
        "@id": "https://www.bleuprovencefinewines.com/#winestore",
        name: "Bleu Provence Fine Wines",
        url: "https://www.bleuprovencefinewines.com",
        telephone: "+12392618239",
        image: {
          "@type": "ImageObject",
          url: "https://www.bleuprovencenaples.com/images/schema/wine-room.jpg",
          width: 1200,
          height: 586
        },
        description:
          "Adjacent retail wine shop offering 3,000+ curated artisanal and organic wines from the Bleu Provence cellar.",
        parentOrganization: {
          "@id": "https://www.bleuprovencenaples.com/#organization"
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "1234 8th Street South",
          addressLocality: "Naples",
          addressRegion: "FL",
          postalCode: "34102",
          addressCountry: "US"
        }
      },

      // ── External links ──
      sameAs: [
        "https://www.instagram.com/bleuprovencenaples",
        "https://www.facebook.com/bleuprovencenaples",
        "https://x.com/BleuProvenceUS",
        "https://www.linkedin.com/company/bleu-provence",
        "https://g.page/bleuprovencenaples",
        "https://www.tripadvisor.com/Restaurant_Review-g34467-d393152-Reviews-Bleu_Provence-Naples_Florida.html",
        "https://www.yelp.com/biz/bleu-provence-naples"
      ]
    },

    // ───────────────────────────────────────────────
    // 3. BreadcrumbList
    // ───────────────────────────────────────────────
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.bleuprovencenaples.com/#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.bleuprovencenaples.com"
        }
      ]
    }
  ]
};
