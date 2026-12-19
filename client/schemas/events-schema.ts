import { breadcrumbSchema, webpageSchema } from "./articles-schema";
import {
  SITE_URL,
  websiteRef,
  restaurantRef,
  authors,
} from "./schema-constants";

const RESY_URL = "https://resy.com/cities/naples-fl/venues/bleu-provence";

const createEventImages = (
  slug: string,
  images: [
    { path: string; width: number; height: number; caption: string },
    { path: string; width: number; height: number; caption: string },
    { path: string; width: number; height: number; caption: string },
  ]
) => {
  const suffixes = ["primaryimage", "image1", "image2"] as const;
  return images.map((img, i) => ({
    "@type": "ImageObject",
    "@id": `${SITE_URL}/blog/${slug}#${suffixes[i]}`,
    url: `${SITE_URL}${img.path}`,
    contentUrl: `${SITE_URL}${img.path}`,
    width: img.width,
    height: img.height,
    caption: img.caption,
  }));
};

export const doverSoleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "dover-sole",
      "Chef Gaspard's Signature Dover Sole Meunière – Fridays This Season"
    ),
    webpageSchema(
      "blog",
      "Chef Gaspard's Signature Dover Sole Meunière – Fridays This Season | Bleu Provence",
      "Every Friday evening during winter season, Chef Gaspard presents his signature Dover Sole Meunière — served with potato purée, seasonal vegetables, and a lemon-caper sauce.",
      "dover-sole",
      "article"
    ),
    ...createEventImages("dover-sole", [
      {
        path: "/images/schema/dover-sole/dover-sole-16x9.jpg",
        width: 1896,
        height: 1066,
        caption: "Chef Gaspard's Signature Dover Sole Meunière",
      },
      {
        path: "/images/schema/dover-sole/dover-sole-4x3.jpg",
        width: 1686,
        height: 1264,
        caption: "Chef Gaspard's Signature Dover Sole Meunière",
      },
      {
        path: "/images/schema/dover-sole/dover-sole-1x1.jpg",
        width: 1264,
        height: 1264,
        caption: "Chef Gaspard's Signature Dover Sole Meunière",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/dover-sole#article`,
      headline:
        "Chef Gaspard's Signature Dover Sole Meunière – Fridays This Season",
      alternativeHeadline:
        "Dover Sole Meunière Filets, Classic French Technique, Every Friday at Bleu Provence",
      description:
        "Every Friday evening, Chef Gaspard presents his signature Dover Sole Meunière — served with potato purée, seasonal vegetables, and a lemon-caper sauce.",
      url: `${SITE_URL}/blog/dover-sole`,
      inLanguage: "en-US",
      datePublished: "2026-03-08T12:00:00-04:00",
      dateModified: "2026-03-08T12:00:00-04:00",
      wordCount: 311,
      articleSection: "Events",
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      mainEntityOfPage: { "@id": `${SITE_URL}/blog/dover-sole#webpage` },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      image: [
        { "@id": `${SITE_URL}/blog/dover-sole#primaryimage` },
        { "@id": `${SITE_URL}/blog/dover-sole#image1` },
        { "@id": `${SITE_URL}/blog/dover-sole#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Sole Meunière",
        sameAs: "https://en.wikipedia.org/wiki/Sole_meuni%C3%A8re",
      },
    },
  ],
};

export const happyHourSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    {
      ...restaurantRef,
      makesOffer: [
        {
          "@type": "Offer",
          "@id": `${SITE_URL}/blog/happy-hour#offer-wine`,
          name: "Happy Hour Glass of Wine",
          url: `${SITE_URL}/blog/happy-hour`,
          price: 10,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          description:
            "Curated glasses of wine at the bar daily from 5 PM to 6 PM.",
        },
        {
          "@type": "Offer",
          "@id": `${SITE_URL}/blog/happy-hour#offer-cocktails`,
          name: "Happy Hour Signature Cocktails",
          url: `${SITE_URL}/blog/happy-hour`,
          price: 12,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          description:
            "Handcrafted signature cocktails at the bar daily from 5 PM to 6 PM.",
        },
        {
          "@type": "Offer",
          "@id": `${SITE_URL}/blog/happy-hour#offer-bites`,
          name: "Happy Hour French Bar Bites",
          url: `${SITE_URL}/blog/happy-hour`,
          price: 8,
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: 8,
            maxPrice: 13,
            priceCurrency: "USD",
          },
          availability: "https://schema.org/InStock",
          description: "French bar bites from $8 to $13 daily from 5 PM to 6 PM.",
        },
      ],
    },
    authors.thomasCariot,
    breadcrumbSchema(
      "happy-hour",
      "Exclusive Happy Hour: Joie de Vivre at Bleu Provence"
    ),
    webpageSchema(
      "blog",
      "Exclusive Happy Hour: Joie de Vivre at Bleu Provence",
      "Daily ritual at the bar from 5 PM to 6 PM: $10 featured glasses of wine, $12 specialty cocktails, and French bar bites from $8 to $13.",
      "happy-hour",
      "article"
    ),
    ...createEventImages("happy-hour", [
      {
        path: "/images/schema/happy-hour/cocktails-16x9.jpg",
        width: 1898,
        height: 1067,
        caption: "Cocktails at Bleu Provence",
      },
      {
        path: "/images/schema/happy-hour/cocktails-4x3.jpg",
        width: 1686,
        height: 1264,
        caption: "Cocktails at Bleu Provence",
      },
      {
        path: "/images/schema/happy-hour/cocktails-1x1.jpg",
        width: 1200,
        height: 1200,
        caption: "Cocktails at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/happy-hour#article`,
      url: `${SITE_URL}/blog/happy-hour`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: { "@id": `${SITE_URL}/blog/happy-hour#webpage` },
      headline: "Exclusive Happy Hour: Joie de Vivre at Bleu Provence",
      description:
        "Daily ritual at the bar from 5 PM to 6 PM: $10 featured glasses of wine, $12 specialty cocktails, and small bites.",
      image: [
        { "@id": `${SITE_URL}/blog/happy-hour#primaryimage` },
        { "@id": `${SITE_URL}/blog/happy-hour#image1` },
        { "@id": `${SITE_URL}/blog/happy-hour#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Happy Hour",
        sameAs: "https://en.wikipedia.org/wiki/Happy_hour",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2025-11-01T12:00:00-04:00",
      dateModified: "2025-11-01T12:00:00-04:00",
      inLanguage: "en-US",
      wordCount: 396,
      articleSection: "Specials & Offers",
    },
  ],
};

export const earlyDiningSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    {
      ...restaurantRef,
      makesOffer: {
        "@type": "Offer",
        "@id": `${SITE_URL}/blog/early-dining#offer`,
        name: "Early Dining – 20% Off Entire Menu",
        url: `${SITE_URL}/blog/early-dining`,
        availability: "https://schema.org/InStock",
        description:
          "Save 20% off the entire menu daily for dine-in dinners started between 5:00 PM and 5:30 PM (order placed by 5:15 PM; excludes holidays and special events).",
        eligibleTransactionVolume: {
          "@type": "PriceSpecification",
          priceCurrency: "USD",
        },
      },
    },
    authors.thomasCariot,
    breadcrumbSchema("early-dining", "Discover Early Dining at Bleu Provence"),
    webpageSchema(
      "blog",
      "Discover Early Dining at Bleu Provence – 20% Off",
      "Enjoy 20% off the entire menu every day for dine-in dinners started between 5:00 PM and 5:30 PM at Bleu Provence in Naples, FL.",
      "early-dining",
      "article"
    ),
    ...createEventImages("early-dining", [
      {
        path: "/images/schema/early-dining/early-dining-16x9.jpg",
        width: 1870,
        height: 1052,
        caption: "Provençal dishes at Bleu Provence",
      },
      {
        path: "/images/schema/early-dining/early-dining-4x3.jpg",
        width: 1402,
        height: 1052,
        caption: "Provençal dishes at Bleu Provence",
      },
      {
        path: "/images/schema/early-dining/early-dining-1x1.jpg",
        width: 1052,
        height: 1052,
        caption: "Provençal dishes at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/early-dining#article`,
      url: `${SITE_URL}/blog/early-dining`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: { "@id": `${SITE_URL}/blog/early-dining#webpage` },
      headline: "Discover Early Dining at Bleu Provence – 20% Off",
      description:
        "Save 20% off the entire menu daily when your dinner starts between 5:00 PM and 5:30 PM at Bleu Provence, Naples' French fine dining destination.",
      image: [
        { "@id": `${SITE_URL}/blog/early-dining#primaryimage` },
        { "@id": `${SITE_URL}/blog/early-dining#image1` },
        { "@id": `${SITE_URL}/blog/early-dining#image2` },
      ],
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-01-01T12:00:00-05:00",
      dateModified: "2026-01-01T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 339,
      articleSection: "Specials & Offers",
    },
  ],
};

export const beefWellingtonEventSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "beef-wellington",
      "Chef Gaspard's Wagyu Beef Wellington Returns | December 11, 2026"
    ),
    webpageSchema(
      "blog",
      "Chef Gaspard's Wagyu Beef Wellington Returns | December 11, 2026 | Bleu Provence",
      "Experience Chef Gaspard's homemade Wagyu Beef Wellington on Friday, December 11, 2026 at Bleu Provence in Naples, FL.",
      "beef-wellington",
      "event"
    ),
    ...createEventImages("beef-wellington", [
      {
        path: "/images/schema/beef-wellington/beef-wellington-16x9.jpg",
        width: 1599,
        height: 899,
        caption: "Wagyu Beef Wellington at Bleu Provence",
      },
      {
        path: "/images/schema/beef-wellington/beef-wellington-4x3.jpg",
        width: 1599,
        height: 1199,
        caption: "Wagyu Beef Wellington at Bleu Provence",
      },
      {
        path: "/images/schema/beef-wellington/beef-wellington-1x1.jpg",
        width: 1200,
        height: 1200,
        caption: "Wagyu Beef Wellington at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/beef-wellington#article`,
      url: `${SITE_URL}/blog/beef-wellington`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: { "@id": `${SITE_URL}/blog/beef-wellington#webpage` },
      headline: "Chef Gaspard's Wagyu Beef Wellington Returns",
      alternativeHeadline:
        "A Timeless French Classic Reimagined with Wagyu Beef",
      description:
        "Experience the culinary artistry of Wagyu Beef Wellington, prepared by Chef Gaspard with mushroom duxelles, Jambon de Bayonne, and hand-rolled puff pastry.",
      image: [
        { "@id": `${SITE_URL}/blog/beef-wellington#primaryimage` },
        { "@id": `${SITE_URL}/blog/beef-wellington#image1` },
        { "@id": `${SITE_URL}/blog/beef-wellington#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Beef Wellington",
        sameAs: "https://en.wikipedia.org/wiki/Beef_Wellington",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-03-22T12:00:00-04:00",
      dateModified: "2026-12-01T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 668,
      articleSection: "Events",
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/beef-wellington#event`,
      name: "Chef Gaspard's Wagyu Beef Wellington Returns",
      description:
        "One-evening culinary event featuring Chef Gaspard's homemade Wagyu Beef Wellington with grilled asparagus and morel mushroom sauce at Bleu Provence.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/beef-wellington`,
      image: [
        { "@id": `${SITE_URL}/blog/beef-wellington#primaryimage` },
        { "@id": `${SITE_URL}/blog/beef-wellington#image1` },
        { "@id": `${SITE_URL}/blog/beef-wellington#image2` },
      ],
      startDate: "2026-12-11T17:00:00-05:00",
      endDate: "2026-12-11T22:00:00-05:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/LimitedAvailability",
        validFrom: "2026-12-01",
        validThrough: "2026-12-11",
        url: RESY_URL,
        price: 71.99,
        priceCurrency: "USD",
      },
      subjectOf: { "@id": `${SITE_URL}/blog/beef-wellington#article` },
      inLanguage: "en-US",
    },
  ],
};

export const easterMenuSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "easter-menu",
      "Chef Gaspard's Easter Menu | April 5, 2026"
    ),
    webpageSchema(
      "blog",
      "Chef Gaspard's Easter Menu | April 5, 2026 | Bleu Provence",
      "Celebrate Easter at Bleu Provence with Chef Gaspard's $90 three-course prix fixe menu featuring Provençal spring specialties.",
      "easter-menu",
      "event"
    ),
    ...createEventImages("easter-menu", [
      {
        path: "/images/schema/easter-menu/easter-menu-16x9.jpg",
        width: 1918,
        height: 1079,
        caption: "Easter celebration at Bleu Provence",
      },
      {
        path: "/images/schema/easter-menu/easter-menu-4x3.jpg",
        width: 1560,
        height: 1170,
        caption: "Easter celebration at Bleu Provence",
      },
      {
        path: "/images/schema/easter-menu/easter-menu-1x1.jpg",
        width: 1170,
        height: 1170,
        caption: "Easter celebration at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/easter-menu#article`,
      url: `${SITE_URL}/blog/easter-menu`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: { "@id": `${SITE_URL}/blog/easter-menu#webpage` },
      headline: "Chef Gaspard's Easter Menu | April 5, 2026",
      description:
        "Celebrate Easter at Bleu Provence with a limited $90 three-course prix fixe menu composed by Chef Gaspard.",
      image: [
        { "@id": `${SITE_URL}/blog/easter-menu#primaryimage` },
        { "@id": `${SITE_URL}/blog/easter-menu#image1` },
        { "@id": `${SITE_URL}/blog/easter-menu#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Easter",
        sameAs: "https://en.wikipedia.org/wiki/Easter",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-03-26T12:00:00-04:00",
      dateModified: "2026-03-26T12:00:00-04:00",
      inLanguage: "en-US",
      wordCount: 497,
      articleSection: "Events",
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/easter-menu#event`,
      name: "Chef Gaspard's Easter Menu",
      description:
        "Three-course $90 prix fixe Easter menu featuring Provençal spring specialties at Bleu Provence.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/easter-menu`,
      image: [
        { "@id": `${SITE_URL}/blog/easter-menu#primaryimage` },
        { "@id": `${SITE_URL}/blog/easter-menu#image1` },
        { "@id": `${SITE_URL}/blog/easter-menu#image2` },
      ],
      startDate: "2026-04-05T14:00:00-04:00",
      endDate: "2026-04-05T21:00:00-04:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/SoldOut",
        validFrom: "2026-03-26",
        validThrough: "2026-04-05",
        url: RESY_URL,
        price: 90,
        priceCurrency: "USD",
      },
      subjectOf: { "@id": `${SITE_URL}/blog/easter-menu#article` },
      inLanguage: "en-US",
    },
  ],
};

export const mothersDay2026Schema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "mothers-day",
      "Chef Gaspard's Mother's Day Menu | May 10, 2026"
    ),
    webpageSchema(
      "blog",
      "Chef Gaspard's Mother's Day Menu | May 10, 2026 | Bleu Provence",
      "Celebrate Mother's Day in Naples, FL at Bleu Provence with an elegant $80 three-course prix fixe menu on Sunday, May 10, 2026, from 4 to 9 PM.",
      "mothers-day",
      "event"
    ),
    ...createEventImages("mothers-day", [
      {
        path: "/images/schema/mothers-day/mothers-day-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Mother's Day dining at Bleu Provence",
      },
      {
        path: "/images/schema/mothers-day/mothers-day-4x3.jpg",
        width: 569,
        height: 427,
        caption: "Mother's Day dining at Bleu Provence",
      },
      {
        path: "/images/schema/mothers-day/mothers-day-1x1.jpg",
        width: 426,
        height: 426,
        caption: "Mother's Day dining at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/mothers-day#article`,
      headline: "Mother's Day Menu – Sunday, May 10th",
      alternativeHeadline:
        "Chef Gaspard's Mother's Day Menu: Provençal Specialties, Fresh Ingredients, Elegant Setting",
      description:
        "Celebrate Mother's Day with a special 3-course menu at Bleu Provence on Sunday, May 10th, 2026. Featuring French Provençal specialties, fresh seasonal ingredients, and an elegant dining experience.",
      url: `${SITE_URL}/blog/mothers-day`,
      datePublished: "2026-03-26T12:00:00-04:00",
      dateModified: "2026-03-26T12:00:00-04:00",
      inLanguage: "en-US",
      articleSection: "Events",
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      mainEntityOfPage: { "@id": `${SITE_URL}/blog/mothers-day#webpage` },
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      image: [
        { "@id": `${SITE_URL}/blog/mothers-day#primaryimage` },
        { "@id": `${SITE_URL}/blog/mothers-day#image1` },
        { "@id": `${SITE_URL}/blog/mothers-day#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Mother's Day",
        sameAs: "https://en.wikipedia.org/wiki/Mother%27s_Day",
      },
      mentions: [
        {
          "@type": "Thing",
          name: "French Provençal Cuisine",
          sameAs: "https://en.wikipedia.org/wiki/Proven%C3%A7al_cuisine",
        },
        {
          "@type": "Thing",
          name: "Seasonal Food",
          sameAs: "https://en.wikipedia.org/wiki/Seasonal_food",
        },
      ],
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/mothers-day#event`,
      name: "Chef Gaspard's Mother's Day Menu",
      description:
        "Celebrate Mom with a special $80 three-course prix fixe menu featuring French Provençal specialties and seasonal ingredients at Bleu Provence.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/mothers-day`,
      image: [
        { "@id": `${SITE_URL}/blog/mothers-day#primaryimage` },
        { "@id": `${SITE_URL}/blog/mothers-day#image1` },
        { "@id": `${SITE_URL}/blog/mothers-day#image2` },
      ],
      startDate: "2026-05-10T16:00:00-04:00",
      endDate: "2026-05-10T21:00:00-04:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "Offer",
        price: 80,
        priceCurrency: "USD",
        availability: "https://schema.org/SoldOut",
        validFrom: "2026-03-26",
        validThrough: "2026-05-10",
        url: RESY_URL,
      },
      subjectOf: { "@id": `${SITE_URL}/blog/mothers-day#article` },
      inLanguage: "en-US",
    },
  ],
};

export const wagyuMondaySchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    {
      ...restaurantRef,
      makesOffer: {
        "@type": "Offer",
        "@id": `${SITE_URL}/blog/wagyu-monday#offer`,
        name: "Wagyu Monday – Carrara Australian Wagyu Sirloin Steak Frites",
        url: `${SITE_URL}/blog/wagyu-monday`,
        price: 34.99,
        priceCurrency: "USD",
        availability: "https://schema.org/LimitedAvailability",
        validFrom: "2026-11-30",
        validThrough: "2026-12-31",
        description:
          "7 oz Carrara Australian Wagyu Sirloin with homemade crispy Parmesan beef tallow fries and Chef Gaspard's signature Béarnaise-style house sauce for $34.99, every Monday evening from November 30 through December 31, 2026. No substitution, no discount applies.",
        itemOffered: {
          "@type": "MenuItem",
          "@id": `${SITE_URL}/blog/wagyu-monday#menu-item`,
          name: "Carrara Australian Wagyu Sirloin Steak Frites",
          description:
            "7 oz Carrara Australian Wagyu Sirloin seared to perfection, served with homemade crispy Parmesan French fries cooked in beef tallow and Chef Gaspard's signature Béarnaise-style butter and herb emulsion.",
          image: { "@id": `${SITE_URL}/blog/wagyu-monday#primaryimage` },
        },
      },
    },
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "wagyu-monday",
      "Wagyu Monday: A Gourmet Start to the Week at Bleu Provence"
    ),
    webpageSchema(
      "blog",
      "Wagyu Monday: A Gourmet Start to the Week at Bleu Provence",
      "Transform your Mondays into a refined culinary tradition: savor our Carrara Australian Wagyu Sirloin Steak Frites with beef tallow fries and Chef Gaspard's signature sauce for $34.99, available every Monday through the end of December.",
      "wagyu-monday",
      "article"
    ),
    ...createEventImages("wagyu-monday", [
      {
        path: "/images/schema/wagyu-monday/wagyu-monday-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Carrara Australian Wagyu Sirloin Steak Frites at Bleu Provence",
      },
      {
        path: "/images/schema/wagyu-monday/wagyu-monday-4x3.jpg",
        width: 636,
        height: 477,
        caption: "Carrara Australian Wagyu Sirloin Steak Frites at Bleu Provence",
      },
      {
        path: "/images/schema/wagyu-monday/wagyu-monday-1x1.jpg",
        width: 479,
        height: 479,
        caption: "Carrara Australian Wagyu Sirloin Steak Frites at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/wagyu-monday#article`,
      url: `${SITE_URL}/blog/wagyu-monday`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: { "@id": `${SITE_URL}/blog/wagyu-monday#webpage` },
      headline: "Wagyu Monday: A Gourmet Start to the Week at Bleu Provence",
      alternativeHeadline:
        "Carrara Australian Wagyu Sirloin Steak Frites for $34.99 Every Monday Evening",
      description:
        "Transform your Mondays into a refined culinary tradition: savor our 7 oz Carrara Australian Wagyu Sirloin Steak Frites with homemade crispy Parmesan beef tallow fries and Chef Gaspard's signature Béarnaise-style sauce for $34.99, available every Monday evening through December 2026 at Bleu Provence.",
      image: [
        { "@id": `${SITE_URL}/blog/wagyu-monday#primaryimage` },
        { "@id": `${SITE_URL}/blog/wagyu-monday#image1` },
        { "@id": `${SITE_URL}/blog/wagyu-monday#image2` },
      ],
      about: [
        {
          "@type": "Thing",
          name: "Steak frites",
          sameAs: "https://en.wikipedia.org/wiki/Steak_frites",
        },
        {
          "@type": "Thing",
          name: "Wagyu",
          sameAs: "https://en.wikipedia.org/wiki/Wagyu",
        },
      ],
      mentions: [
        { "@id": `${SITE_URL}/#gaspard-toulouppe` },
        { "@id": `${SITE_URL}/blog/wagyu-monday#offer` },
        {
          "@type": "Thing",
          name: "Béarnaise sauce",
          sameAs: "https://en.wikipedia.org/wiki/B%C3%A9arnaise_sauce",
        },
      ],
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-11-26T12:00:00-05:00",
      dateModified: "2026-12-01T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 428,
      articleSection: "Specials & Offers",
    },
  ],
};
