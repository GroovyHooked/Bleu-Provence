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
      inLanguage: "en-US"
    },

    // ───────────────────────────────────────────────
    // 2. Organization 
    // ───────────────────────────────────────────────
   {
      "@type": "Organization",
      "@id": "https://www.bleuprovencenaples.com/#organization",

      name: "Bleu Provence",
      url: "https://www.bleuprovencenaples.com",
      description: "Family-owned French bistro in Naples, FL, serving refined Provençal cuisine since 1999. Award-winning wine cellar with over 3,000 references. Ingredients sourced from Sanctuary Organic Farm.",
      slogan: "Provence cuisine, farm-to-table dishes, and more than 3,000 terroir wines.",
      foundingDate: "1999-01-01",
      telephone: "+12392618239",
      email: "bleuprovencenaples@hotmail.com",

      logo: {
        "@type": "ImageObject",
        "@id": "https://www.bleuprovencenaples.com/#logo",
        url: "https://www.bleuprovencenaples.com/images/schema/logo.webp",
        contentUrl: "https://www.bleuprovencenaples.com/images/schema/logo.webp",
        width: 748,
        height: 321,
        caption: "Bleu Provence logo"
      },

      image: [{
        "@type": "ImageObject",
        "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9#hero-image-16x9",
        url: "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9.webp",
        contentUrl: "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9.webp",
        width: 1920,
        height: 1080,
        caption: "Provencal fish soup"
      }, {
        "@type": "ImageObject",
        "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3#hero-image-4x3",
        url: "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3.webp",
        contentUrl: "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3.webp",
        width: 1706,
        height: 1280,
        caption: "Provencal fish soup"
      }, {
        "@type": "ImageObject",
        "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1#hero-image-1x1",
        url: "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1.webp",
        contentUrl: "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1.webp",
        width: 1280,
        height: 1280,
        caption: "Provencal fish soup"
      }],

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

      areaServed: {
        "@type": "City",
        "@id": "https://en.wikipedia.org/wiki/Naples,_Florida",
        name: "Naples"
      },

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
          jobTitle: "Owner & Sommelier",
          worksFor: {
            "@id": "https://www.bleuprovencenaples.com/#organization"
          }
        },
        {
          "@type": "Person",
          "@id": "https://www.bleuprovencenaples.com/#kevin-cariot",
          name: "Kévin Cariot",
          givenName: "Kévin",
          familyName: "Cariot",
          jobTitle: "Owner & General Manager",
          worksFor: {
            "@id": "https://www.bleuprovencenaples.com/#organization"
          }
        },
        {
          "@type": "Person",
          "@id": "https://www.bleuprovencenaples.com/#gaspard-toulouppe",
          name: "Gaspard Toulouppe",
          givenName: "Gaspard",
          familyName: "Toulouppe",
          jobTitle: "Head Chef",
          worksFor: {
            "@id": "https://www.bleuprovencenaples.com/#organization"
          }
        }
      ],

      subOrganization: [
        { "@id": "https://www.bleuprovencenaples.com/#restaurant" },
        { "@id": "https://www.bleuprovencefinewines.com/#winestore" }
      ],
      department: {
        "@id": "https://www.bleuprovencefinewines.com/#winestore"
      },
      knowsAbout: [
        "Provençal cuisine",
        "French wine",
        "Organic farming",
        "Farm-to-table dining",
        "Wine pairing"
      ]

    },

    // ───────────────────────────────────────────────
    // 3. Restaurant
    // ───────────────────────────────────────────────

    {
      "@type": "Restaurant",
      "@id": "https://www.bleuprovencenaples.com/#restaurant",

      name: "Bleu Provence",
      url: "https://www.bleuprovencenaples.com",
      description: "Award-winning French restaurant in Naples, FL, serving refined Provençal cuisine with farm-to-table ingredients from Sanctuary Organic Farm. Wine Spectator Grand Award-winning cellar with 3,000+ references.",
      logo: {
        "@id": "https://www.bleuprovencenaples.com/#logo"
      },
      image: [
        { "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-16x9#hero-image-16x9" },
        { "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-4x3#hero-image-4x3" },
        { "@id": "https://www.bleuprovencenaples.com/images/schema/hero/hero-1x1#hero-image-1x1" }
      ],

      telephone: "+12392618239",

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

      hasMap: "https://maps.google.com/?cid=12036804541527489034",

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

      servesCuisine: [
        "French",
        "Provençal",
        "Mediterranean",
        "French Bistro"
      ],

      hasMenu: {
        "@id": "https://www.bleuprovencenaples.com/menu#menu",
        url: "https://www.bleuprovencenaples.com/menu"
      },
      
      acceptsReservations: true,
      priceRange: "$$$",
      currenciesAccepted: "USD",
      paymentAccepted: "Cash, Credit Card",
      smokingAllowed: false,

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
        }
      ],

      potentialAction: {
        "@type": "ReserveAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://resy.com/cities/naples-fl/venues/bleu-provence",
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

      award: [
        "Wine Spectator Grand Award (2015–2025)",
        "Wine Spectator Best of Award of Excellence (2005–2014)"
      ],

      parentOrganization: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },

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
    // 2. Wine Store
    // ───────────────────────────────────────────────

    {
      "@type": "Store",
      "@id": "https://www.bleuprovencefinewines.com/#winestore",
      name: "Bleu Provence Fine Wines",
      url: "https://www.bleuprovencefinewines.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.bleuprovencenaples.com/images/schema/BleuProvenceFineWinesLogo.jpg",
        contentUrl: "https://www.bleuprovencenaples.com/images/schema/BleuProvenceFineWinesLogo.jpg",
        width: 565,
        height: 291,
        caption: "Bleu Provence Fine Wines Logo"
      },
      telephone: "+12392618239",
      image:[ 
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-16x9#wine-room-image-16x9",
          url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-16x9.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-16x9.webp",
          width: 1600,
          height: 900,
          caption: "Wine Cellar at Bleu Provence"
        }, 
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-4x3#wine-room-image-4x3",
          url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-4x3.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-4x3.webp",
          width: 1600,
          height: 1200,
          caption: "Wine Cellar at Bleu Provence"
        }, 
        {
          "@type": "ImageObject",
          "@id": "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-1x1#wine-room-image-1x1",
          url: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-1x1.webp",
          contentUrl: "https://www.bleuprovencenaples.com/images/schema/wine-room/wine-room-1x1.webp",
          width: 1200,
          height: 1200,
          caption: "Wine Cellar at Bleu Provence"
        }
      ],
      description: "Adjacent retail wine shop offering 3,000+ curated artisanal and organic wines from the Bleu Provence cellar.",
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
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 26.132531228988928,
        longitude: -81.7952474573374
      },

      hasMap: "https://www.google.com/maps?cid=17333793078568203422",

      potentialAction: {
        "@type": "OrderAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://www.bleuprovencefinewines.com",
          actionPlatform: [
            "https://schema.org/DesktopWebPlatform",
            "https://schema.org/MobileWebPlatform"
          ]
        },
        deliveryMethod: "http://purl.org/goodrelations/v1#DeliveryModePickUp"
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday",
            "https://schema.org/Saturday",
            "https://schema.org/Sunday"
          ],
          opens: "15:00",
          closes: "21:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday",
            "https://schema.org/Saturday"
          ],
          opens: "09:00",
          closes: "12:00"
        }
      ],

      sameAs: [
        "https://www.facebook.com/bleuprovencenaples",
        "https://www.instagram.com/bleuprovencefinewines/",
        "https://x.com/bleuprovenceus"
      ]
    },

    // ───────────────────────────────────────────────
    // 5. BreadcrumbList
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
    },

    // ───────────────────────────────────────────────
    // 6. WebPage
    // ───────────────────────────────────────────────
    {
      "@type": "WebPage",
      "@id": "https://www.bleuprovencenaples.com/#webpage",
      url: "https://www.bleuprovencenaples.com",
      name: "Bleu Provence - Fine Dining Restaurant in Naples, FL",
      description: "Bleu Provence offers authentic French cuisine, an award-winning wine cellar, and private event spaces in the heart of Naples, Florida.",
      inLanguage: "en-US",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/#website"
      },
      breadcrumb: {
        "@id": "https://www.bleuprovencenaples.com/#breadcrumb"
      },
      about: {
        "@id": "https://www.bleuprovencenaples.com/#organization"
      },
      mainEntity: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      }
    }
  ]
}
