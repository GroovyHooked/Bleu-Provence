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

export const freedomWatersEventSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    breadcrumbSchema(
      "bleu-provence-supports-freedom-waters-foundation",
      "Bleu Provence Supports the Freedom Waters Foundation"
    ),
    webpageSchema(
      "blog",
      "Bleu Provence Supports the Freedom Waters Foundation | Bleu Provence",
      "Supporting the 12th Annual Kind Mariners Ball and 20 Years of Service benefiting the Freedom Waters Foundation in Naples, FL.",
      "bleu-provence-supports-freedom-waters-foundation",
      "event"
    ),
    ...createEventImages("bleu-provence-supports-freedom-waters-foundation", [
      {
        path: "/images/schema/freedom-waters/freedom-waters-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Bleu Provence supports the Freedom Waters Foundation",
      },
      {
        path: "/images/schema/freedom-waters/freedom-waters-4x3.jpg",
        width: 640,
        height: 480,
        caption: "Bleu Provence supports the Freedom Waters Foundation",
      },
      {
        path: "/images/schema/freedom-waters/freedom-waters-1x1.jpg",
        width: 480,
        height: 480,
        caption: "Bleu Provence supports the Freedom Waters Foundation",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation#article`,
      url: `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation#webpage`,
      },
      headline: "Bleu Provence Supports the Freedom Waters Foundation",
      alternativeHeadline:
        "Supporting the 12th Annual Kind Mariners Ball and 20 Years of Service",
      description:
        "Bleu Provence supports the 12th Annual Kind Mariners Ball at the Naples Yacht Club, benefiting the Freedom Waters Foundation's 20 years of therapeutic boating experiences.",
      image: [
        {
          "@id": `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation#primaryimage`,
        },
        {
          "@id": `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation#image1`,
        },
        {
          "@id": `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation#image2`,
        },
      ],
      about: {
        "@type": "Organization",
        name: "Freedom Waters Foundation",
        url: "https://freedomwatersfoundation.org",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-02-01T12:00:00-05:00",
      dateModified: "2026-02-01T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 398,
      articleSection: "Community & Events",
    },
    {
      "@type": "Event",
      "@id": `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation#event`,
      name: "12th Annual Kind Mariners Ball – Freedom Waters Foundation",
      description:
        "Charity gala celebrating 20 years of service by the Freedom Waters Foundation at the Naples Yacht Club, featuring two exclusive Bleu Provence culinary auction lots.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation`,
      image: [
        {
          "@id": `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation#primaryimage`,
        },
        {
          "@id": `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation#image1`,
        },
        {
          "@id": `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation#image2`,
        },
      ],
      startDate: "2026-02-19T18:00:00-05:00",
      endDate: "2026-02-19T22:00:00-05:00",
      organizer: {
        "@type": "Organization",
        name: "Freedom Waters Foundation",
        url: "https://freedomwatersfoundation.org",
      },
      sponsor: { "@id": `${SITE_URL}/#restaurant` },
      location: {
        "@type": "Place",
        name: "Naples Yacht Club",
        address: {
          "@type": "PostalAddress",
          streetAddress: "700 14th Ave S",
          addressLocality: "Naples",
          addressRegion: "FL",
          postalCode: "34102",
          addressCountry: "US",
        },
      },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/SoldOut",
        url: "https://e.givesmart.com/events/Krk/",
      },
      subjectOf: {
        "@id": `${SITE_URL}/blog/bleu-provence-supports-freedom-waters-foundation#article`,
      },
      inLanguage: "en-US",
    },
  ],
};

export const christmasEve2026Schema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "christmas-eve-specials-2026",
      "Christmas Eve Specials: Celebrate Le Réveillon de Noël at Bleu Provence"
    ),
    webpageSchema(
      "blog",
      "Christmas Eve Specials: Celebrate Le Réveillon de Noël at Bleu Provence | Bleu Provence",
      "Celebrate Christmas Eve on Thursday, December 24, 2026, at Bleu Provence in Naples. Discover Chef Gaspard's festive holiday specials featuring Scallop Tataki, Beef Wellington, Butter-Poached Whole Maine Lobster, and Macarons.",
      "christmas-eve-specials-2026",
      "event"
    ),
    ...createEventImages("christmas-eve-specials-2026", [
      {
        path: "/images/schema/christmas-eves-specials/christmas-eves-specials-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Christmas Eve Specials at Bleu Provence",
      },
      {
        path: "/images/schema/christmas-eves-specials/christmas-eves-specials-4x3.jpg",
        width: 569,
        height: 427,
        caption: "Christmas Eve Specials at Bleu Provence",
      },
      {
        path: "/images/schema/christmas-eves-specials/christmas-eves-specials-1x1.jpg",
        width: 427,
        height: 427,
        caption: "Christmas Eve Specials at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/christmas-eve-specials-2026#article`,
      url: `${SITE_URL}/blog/christmas-eve-specials-2026`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/christmas-eve-specials-2026#webpage`,
      },
      headline:
        "Christmas Eve Specials: Celebrate Le Réveillon de Noël at Bleu Provence",
      alternativeHeadline:
        "Chef Gaspard's Christmas Eve Dinner Specials – Thursday, December 24, 2026",
      description:
        "Celebrate Christmas Eve on Thursday, December 24, 2026, at Bleu Provence in Naples with Chef Gaspard's holiday specials: Scallop Tataki, Pear & Foie Gras Tart, Beef Wellington, Butter-Poached Whole Maine Lobster, and Macarons.",
      image: [
        { "@id": `${SITE_URL}/blog/christmas-eve-specials-2026#primaryimage` },
        { "@id": `${SITE_URL}/blog/christmas-eve-specials-2026#image1` },
        { "@id": `${SITE_URL}/blog/christmas-eve-specials-2026#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Christmas Eve",
        sameAs: "https://en.wikipedia.org/wiki/Christmas_Eve",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-12-01T12:00:00-05:00",
      dateModified: "2026-12-01T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 441,
      articleSection: "Events",
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/christmas-eve-specials-2026#event`,
      name: "Christmas Eve Specials – Le Réveillon de Noël 2026",
      description:
        "Festive Christmas Eve dinner specials crafted by Chef Gaspard on Thursday, December 24, 2026 at Bleu Provence in Naples, FL.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/christmas-eve-specials-2026`,
      image: [
        { "@id": `${SITE_URL}/blog/christmas-eve-specials-2026#primaryimage` },
        { "@id": `${SITE_URL}/blog/christmas-eve-specials-2026#image1` },
        { "@id": `${SITE_URL}/blog/christmas-eve-specials-2026#image2` },
      ],
      startDate: "2026-12-24T17:00:00-05:00",
      endDate: "2026-12-24T22:00:00-05:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "AggregateOffer",
        lowPrice: 16.5,
        priceCurrency: "USD",
        availability: "https://schema.org/LimitedAvailability",
        validFrom: "2026-12-01",
        validThrough: "2026-12-24",
        url: RESY_URL,
      },
      subjectOf: {
        "@id": `${SITE_URL}/blog/christmas-eve-specials-2026#article`,
      },
      inLanguage: "en-US",
    },
  ],
};

export const christmasEve2025Schema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema("christmas-eves-specials", "Christmas Eve's Specials"),
    webpageSchema(
      "blog",
      "Christmas Eve's Specials | Bleu Provence",
      "Celebrate Christmas Eve at Bleu Provence in Naples, FL. Enjoy Chef Gaspard's holiday specials & award-winning wine list.",
      "christmas-eves-specials",
      "event"
    ),
    ...createEventImages("christmas-eves-specials", [
      {
        path: "/images/schema/christmas-eves-specials/christmas-eves-specials-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Christmas Eve's Specials at Bleu Provence",
      },
      {
        path: "/images/schema/christmas-eves-specials/christmas-eves-specials-4x3.jpg",
        width: 569,
        height: 427,
        caption: "Christmas Eve's Specials at Bleu Provence",
      },
      {
        path: "/images/schema/christmas-eves-specials/christmas-eves-specials-1x1.jpg",
        width: 427,
        height: 427,
        caption: "Christmas Eve's Specials at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/christmas-eves-specials#article`,
      url: `${SITE_URL}/blog/christmas-eves-specials`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/christmas-eves-specials#webpage`,
      },
      headline: "Christmas Eve's Specials",
      alternativeHeadline: "Chef Gaspard's Christmas Eve Specials 2025",
      description:
        "Celebrate Christmas Eve at Bleu Provence in Naples, FL with Chef Gaspard's holiday specials featuring Herb Roasted Potatoes with Black Truffle, Oysters, Beef Wellington, Chilean Seabass, and Langres Cheese.",
      image: [
        { "@id": `${SITE_URL}/blog/christmas-eves-specials#primaryimage` },
        { "@id": `${SITE_URL}/blog/christmas-eves-specials#image1` },
        { "@id": `${SITE_URL}/blog/christmas-eves-specials#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Christmas Eve",
        sameAs: "https://en.wikipedia.org/wiki/Christmas_Eve",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2025-12-10T12:00:00-05:00",
      dateModified: "2025-12-10T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 366,
      articleSection: "Events",
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/christmas-eves-specials#event`,
      name: "Chef Gaspard's Christmas Eve Specials 2025",
      description:
        "Exclusive Christmas Eve dinner specials crafted by Chef Gaspard on December 24, 2025 at Bleu Provence in Naples, FL.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/christmas-eves-specials`,
      image: [
        { "@id": `${SITE_URL}/blog/christmas-eves-specials#primaryimage` },
        { "@id": `${SITE_URL}/blog/christmas-eves-specials#image1` },
        { "@id": `${SITE_URL}/blog/christmas-eves-specials#image2` },
      ],
      startDate: "2025-12-24T17:00:00-05:00",
      endDate: "2025-12-24T22:00:00-05:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "AggregateOffer",
        lowPrice: 28.99,
        highPrice: 73.99,
        priceCurrency: "USD",
        availability: "https://schema.org/SoldOut",
        validFrom: "2025-12-10",
        validThrough: "2025-12-24",
        url: RESY_URL,
      },
      subjectOf: { "@id": `${SITE_URL}/blog/christmas-eves-specials#article` },
      inLanguage: "en-US",
    },
  ],
};

export const electricViolinSarahBallSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    breadcrumbSchema(
      "electric-violin-sarah-ball",
      "An Evening of Electric Violin with Sarah Ball | September 16, 2026"
    ),
    webpageSchema(
      "blog",
      "An Evening of Electric Violin with Sarah Ball | September 16, 2026 | Bleu Provence",
      "On Wednesday, September 16, 2026, Bleu Provence invites guests to a special summer evening with electric violinist Sarah Ball, whose live solo performance will accompany dinner from 6:00 PM to 9:00 PM.",
      "electric-violin-sarah-ball",
      "event"
    ),
    ...createEventImages("electric-violin-sarah-ball", [
      {
        path: "/images/schema/electric-violin-sarah-ball/electric-violin-sarah-ball-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Live electric violin performance with Sarah Ball at Bleu Provence",
      },
      {
        path: "/images/schema/electric-violin-sarah-ball/electric-violin-sarah-ball-4x3.jpg",
        width: 636,
        height: 477,
        caption: "Live electric violin performance with Sarah Ball at Bleu Provence",
      },
      {
        path: "/images/schema/electric-violin-sarah-ball/electric-violin-sarah-ball-1x1.jpg",
        width: 477,
        height: 477,
        caption: "Live electric violin performance with Sarah Ball at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/electric-violin-sarah-ball#article`,
      url: `${SITE_URL}/blog/electric-violin-sarah-ball`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/electric-violin-sarah-ball#webpage`,
      },
      headline:
        "An Evening of Electric Violin with Sarah Ball | September 16, 2026",
      description:
        "Live solo electric violin performance by Sarah Ball during dinner service at Bleu Provence on Wednesday, September 16, 2026 from 6:00 PM to 9:00 PM.",
      image: [
        { "@id": `${SITE_URL}/blog/electric-violin-sarah-ball#primaryimage` },
        { "@id": `${SITE_URL}/blog/electric-violin-sarah-ball#image1` },
        { "@id": `${SITE_URL}/blog/electric-violin-sarah-ball#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Electric violin",
        sameAs: "https://en.wikipedia.org/wiki/Electric_violin",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-08-20T12:00:00-04:00",
      dateModified: "2026-08-20T12:00:00-04:00",
      inLanguage: "en-US",
      wordCount: 434,
      articleSection: "Events",
    },
    {
      "@type": "MusicEvent",
      "@id": `${SITE_URL}/blog/electric-violin-sarah-ball#event`,
      name: "An Evening of Electric Violin with Sarah Ball",
      description:
        "Live solo electric violin performance by Sarah Ball (Jade Strings) accompanying dinner service at Bleu Provence in Naples, FL.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/electric-violin-sarah-ball`,
      image: [
        { "@id": `${SITE_URL}/blog/electric-violin-sarah-ball#primaryimage` },
        { "@id": `${SITE_URL}/blog/electric-violin-sarah-ball#image1` },
        { "@id": `${SITE_URL}/blog/electric-violin-sarah-ball#image2` },
      ],
      startDate: "2026-09-16T18:00:00-04:00",
      endDate: "2026-09-16T21:00:00-04:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: {
        "@type": "Person",
        name: "Sarah Ball",
        jobTitle: "Electric Violinist",
        url: "https://jadestrings.com/about",
      },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/SoldOut",
        validFrom: "2026-08-20",
        validThrough: "2026-09-16",
        url: RESY_URL,
      },
      subjectOf: {
        "@id": `${SITE_URL}/blog/electric-violin-sarah-ball#article`,
      },
      inLanguage: "en-US",
    },
  ],
};

export const fathersDay2026Schema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema("fathers-day", "Father's Day Special | June 21, 2026"),
    webpageSchema(
      "blog",
      "Father's Day Special | June 21, 2026 | Bleu Provence",
      "Celebrate Father's Day at Bleu Provence with Chef Gaspard's Roasted Chicken Special, served with French fries and a glass of Burgundy wine for $32.99.",
      "fathers-day",
      "event"
    ),
    ...createEventImages("fathers-day", [
      {
        path: "/images/schema/fathers-day/fathers-day-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Father's Day Roasted Chicken Special at Bleu Provence",
      },
      {
        path: "/images/schema/fathers-day/fathers-day-4x3.jpg",
        width: 576,
        height: 432,
        caption: "Father's Day Roasted Chicken Special at Bleu Provence",
      },
      {
        path: "/images/schema/fathers-day/fathers-day-1x1.jpg",
        width: 432,
        height: 432,
        caption: "Father's Day Roasted Chicken Special at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/fathers-day#article`,
      url: `${SITE_URL}/blog/fathers-day`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: { "@id": `${SITE_URL}/blog/fathers-day#webpage` },
      headline: "Father's Day Special | June 21, 2026",
      alternativeHeadline:
        "Chef Gaspard's Roasted Chicken, French Fries & Burgundy Wine for $32.99",
      description:
        "Celebrate Father's Day on Sunday, June 21, 2026 at Bleu Provence with Chef Gaspard's Roasted Chicken served with crispy French fries and a glass of White or Red Burgundy wine for $32.99.",
      image: [
        { "@id": `${SITE_URL}/blog/fathers-day#primaryimage` },
        { "@id": `${SITE_URL}/blog/fathers-day#image1` },
        { "@id": `${SITE_URL}/blog/fathers-day#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Father's Day",
        sameAs: "https://en.wikipedia.org/wiki/Father%27s_Day",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-06-01T12:00:00-04:00",
      dateModified: "2026-06-01T12:00:00-04:00",
      inLanguage: "en-US",
      wordCount: 443,
      articleSection: "Events",
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/fathers-day#event`,
      name: "Chef Gaspard's Father's Day Special",
      description:
        "Father's Day dining special featuring Chef Gaspard's Roasted Chicken with French fries and a glass of Burgundy wine for $32.99 at Bleu Provence.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/fathers-day`,
      image: [
        { "@id": `${SITE_URL}/blog/fathers-day#primaryimage` },
        { "@id": `${SITE_URL}/blog/fathers-day#image1` },
        { "@id": `${SITE_URL}/blog/fathers-day#image2` },
      ],
      startDate: "2026-06-21T17:00:00-04:00",
      endDate: "2026-06-21T21:00:00-04:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "Offer",
        price: 32.99,
        priceCurrency: "USD",
        availability: "https://schema.org/SoldOut",
        validFrom: "2026-06-01",
        validThrough: "2026-06-21",
        url: RESY_URL,
      },
      subjectOf: { "@id": `${SITE_URL}/blog/fathers-day#article` },
      inLanguage: "en-US",
    },
  ],
};

export const fromOurFamilyToYoursSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    {
      ...restaurantRef,
      makesOffer: {
        "@type": "Offer",
        "@id": `${SITE_URL}/blog/from-our-family-to-yours#offer`,
        name: "Provençal Family Tradition – 50% Off Under 18s + Complimentary Dessert",
        url: `${SITE_URL}/blog/from-our-family-to-yours`,
        availability: "https://schema.org/SoldOut",
        validFrom: "2026-08-09",
        validThrough: "2026-08-16",
        description:
          "On Sunday, August 9 and Sunday, August 16, 2026, guests under 18 enjoy 50% off their meal and a complimentary dessert at Bleu Provence.",
      },
    },
    authors.thomasCariot,
    breadcrumbSchema(
      "from-our-family-to-yours",
      "Provençal Family Tradition: 50% Off Under 18s + Free Dessert — Aug. 9 & 16"
    ),
    webpageSchema(
      "blog",
      "Provençal Family Tradition: 50% Off Under 18s + Free Dessert — Aug. 9 & 16 | Bleu Provence",
      "On Sunday, August 9 & 16, gather around the table for a taste of French Provençal family culture. Guests under 18 enjoy 50% off and a complimentary dessert.",
      "from-our-family-to-yours",
      "event"
    ),
    ...createEventImages("from-our-family-to-yours", [
      {
        path: "/images/schema/from-our-family-to-yours/from-our-family-to-yours-16x9.jpg",
        width: 1600,
        height: 900,
        caption: "The Cariot family welcoming guests at Bleu Provence",
      },
      {
        path: "/images/schema/from-our-family-to-yours/from-our-family-to-yours-4x3.jpg",
        width: 1600,
        height: 1200,
        caption: "The Cariot family welcoming guests at Bleu Provence",
      },
      {
        path: "/images/schema/from-our-family-to-yours/from-our-family-to-yours-1x1.jpg",
        width: 1600,
        height: 1600,
        caption: "The Cariot family welcoming guests at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/from-our-family-to-yours#article`,
      url: `${SITE_URL}/blog/from-our-family-to-yours`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/from-our-family-to-yours#webpage`,
      },
      headline:
        "Provençal Family Tradition: 50% Off Under 18s + Free Dessert — Aug. 9 & 16",
      description:
        "On Sunday, August 9 & 16, 2026, Bleu Provence invites families to gather around the table with 50% off and a complimentary dessert for every guest under 18.",
      image: [
        { "@id": `${SITE_URL}/blog/from-our-family-to-yours#primaryimage` },
        { "@id": `${SITE_URL}/blog/from-our-family-to-yours#image1` },
        { "@id": `${SITE_URL}/blog/from-our-family-to-yours#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Provençal cuisine",
        sameAs: "https://en.wikipedia.org/wiki/Proven%C3%A7al_cuisine",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-07-25T12:00:00-04:00",
      dateModified: "2026-07-25T12:00:00-04:00",
      inLanguage: "en-US",
      wordCount: 424,
      articleSection: "Events",
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/from-our-family-to-yours#event`,
      name: "Provençal Family Tradition Sundays at Bleu Provence",
      description:
        "Family Sunday evenings on August 9 and August 16, 2026 where guests under 18 enjoy 50% off and a complimentary dessert at Bleu Provence.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/from-our-family-to-yours`,
      image: [
        { "@id": `${SITE_URL}/blog/from-our-family-to-yours#primaryimage` },
        { "@id": `${SITE_URL}/blog/from-our-family-to-yours#image1` },
        { "@id": `${SITE_URL}/blog/from-our-family-to-yours#image2` },
      ],
      startDate: "2026-08-09T17:00:00-04:00",
      endDate: "2026-08-16T21:00:00-04:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: { "@id": `${SITE_URL}/blog/from-our-family-to-yours#offer` },
      subjectOf: { "@id": `${SITE_URL}/blog/from-our-family-to-yours#article` },
      inLanguage: "en-US",
    },
  ],
};

export const newYearsEve2026Schema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "new-years-eve-specials",
      "New Year's Eve Specials: Celebrate la Saint-Sylvestre at Bleu Provence"
    ),
    webpageSchema(
      "blog",
      "New Year's Eve Specials: Celebrate la Saint-Sylvestre at Bleu Provence | Bleu Provence",
      "Celebrate New Year's Eve on Thursday, December 31, 2026, at Bleu Provence in Naples. Discover Chef Gaspard's specials featuring Foie Gras Mi-Cuit, Grilled Venison Filet, Pan-Seared Turbot Filet, and Éclair Praliné.",
      "new-years-eve-specials",
      "event"
    ),
    ...createEventImages("new-years-eve-specials", [
      {
        path: "/images/schema/new-years-eve-specials/new-years-eve-specials-16x9.jpg",
        width: 640,
        height: 360,
        caption: "New Year's Eve celebration and fine wines at Bleu Provence",
      },
      {
        path: "/images/schema/new-years-eve-specials/new-years-eve-specials-4x3.jpg",
        width: 569,
        height: 427,
        caption: "New Year's Eve celebration and fine wines at Bleu Provence",
      },
      {
        path: "/images/schema/new-years-eve-specials/new-years-eve-specials-1x1.jpg",
        width: 427,
        height: 427,
        caption: "New Year's Eve celebration and fine wines at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/new-years-eve-specials#article`,
      url: `${SITE_URL}/blog/new-years-eve-specials`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/new-years-eve-specials#webpage`,
      },
      headline:
        "New Year's Eve Specials: Celebrate la Saint-Sylvestre at Bleu Provence",
      alternativeHeadline:
        "Chef Gaspard's New Year's Eve Dinner Specials – Thursday, December 31, 2026",
      description:
        "Celebrate New Year's Eve on Thursday, December 31, 2026 at Bleu Provence with Chef Gaspard's specials: Foie Gras Mi-Cuit, Crawfish Cassolette, Grilled Venison Filet, Pan-Seared Turbot Filet, and Éclair Praliné.",
      image: [
        { "@id": `${SITE_URL}/blog/new-years-eve-specials#primaryimage` },
        { "@id": `${SITE_URL}/blog/new-years-eve-specials#image1` },
        { "@id": `${SITE_URL}/blog/new-years-eve-specials#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "New Year's Eve",
        sameAs: "https://en.wikipedia.org/wiki/New_Year%27s_Eve",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-12-01T12:00:00-05:00",
      dateModified: "2026-12-01T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 423,
      articleSection: "Events",
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/new-years-eve-specials#event`,
      name: "New Year's Eve Specials – La Saint-Sylvestre 2026",
      description:
        "New Year's Eve dinner specials crafted by Chef Gaspard on Thursday, December 31, 2026 at Bleu Provence in Naples, FL.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/new-years-eve-specials`,
      image: [
        { "@id": `${SITE_URL}/blog/new-years-eve-specials#primaryimage` },
        { "@id": `${SITE_URL}/blog/new-years-eve-specials#image1` },
        { "@id": `${SITE_URL}/blog/new-years-eve-specials#image2` },
      ],
      startDate: "2026-12-31T17:00:00-05:00",
      endDate: "2026-12-31T22:00:00-05:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "AggregateOffer",
        lowPrice: 16.5,
        priceCurrency: "USD",
        availability: "https://schema.org/LimitedAvailability",
        validFrom: "2026-12-01",
        validThrough: "2026-12-31",
        url: RESY_URL,
      },
      subjectOf: { "@id": `${SITE_URL}/blog/new-years-eve-specials#article` },
      inLanguage: "en-US",
    },
  ],
};

export const sizzleDining2026Schema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "sizzle-dining-2026-menus",
      "Sizzle Dining 2026: Our September Menus"
    ),
    webpageSchema(
      "blog",
      "Sizzle Dining 2026: Our September Menus | Bleu Provence",
      "Throughout September, Chef Gaspard presents two $49 three-course Sizzle Dining menus at Bleu Provence — first the classics of Provence, then an autumn table — with $1 from every meal given to Blessings in a Backpack.",
      "sizzle-dining-2026-menus",
      "event"
    ),
    ...createEventImages("sizzle-dining-2026-menus", [
      {
        path: "/images/schema/sizzle-dining-2026-menus/sizzle-dining-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Sizzle Dining 2026 three-course menus at Bleu Provence",
      },
      {
        path: "/images/schema/sizzle-dining-2026-menus/sizzle-dining-4x3.jpg",
        width: 623,
        height: 467,
        caption: "Sizzle Dining 2026 three-course menus at Bleu Provence",
      },
      {
        path: "/images/schema/sizzle-dining-2026-menus/sizzle-dining-1x1.jpg",
        width: 467,
        height: 467,
        caption: "Sizzle Dining 2026 three-course menus at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/sizzle-dining-2026-menus#article`,
      url: `${SITE_URL}/blog/sizzle-dining-2026-menus`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/sizzle-dining-2026-menus#webpage`,
      },
      headline: "Sizzle Dining 2026: Our September Menus",
      alternativeHeadline:
        "Two $49 Three-Course Provençal & Autumn Menus Supporting Blessings in a Backpack",
      description:
        "Throughout September 2026, Chef Gaspard presents two $49 three-course Sizzle Dining menus at Bleu Provence — A Table of Provence (Sept 1–13) and An Autumn Table (Sept 15–30) — benefiting Blessings in a Backpack of Southwest Florida.",
      image: [
        { "@id": `${SITE_URL}/blog/sizzle-dining-2026-menus#primaryimage` },
        { "@id": `${SITE_URL}/blog/sizzle-dining-2026-menus#image1` },
        { "@id": `${SITE_URL}/blog/sizzle-dining-2026-menus#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Provençal cuisine",
        sameAs: "https://en.wikipedia.org/wiki/Proven%C3%A7al_cuisine",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-08-15T12:00:00-04:00",
      dateModified: "2026-08-15T12:00:00-04:00",
      inLanguage: "en-US",
      wordCount: 1241,
      articleSection: "Events",
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/sizzle-dining-2026-menus#event`,
      name: "Sizzle Dining 2026 at Bleu Provence",
      description:
        "Month-long culinary celebration featuring two $49 three-course dinner menus by Chef Gaspard throughout September 2026, with $1 per meal donated to Blessings in a Backpack SWFL.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/sizzle-dining-2026-menus`,
      image: [
        { "@id": `${SITE_URL}/blog/sizzle-dining-2026-menus#primaryimage` },
        { "@id": `${SITE_URL}/blog/sizzle-dining-2026-menus#image1` },
        { "@id": `${SITE_URL}/blog/sizzle-dining-2026-menus#image2` },
      ],
      startDate: "2026-09-01T17:00:00-04:00",
      endDate: "2026-09-30T21:00:00-04:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "Offer",
        price: 49,
        priceCurrency: "USD",
        availability: "https://schema.org/SoldOut",
        validFrom: "2026-08-15",
        validThrough: "2026-09-30",
        url: RESY_URL,
      },
      subjectOf: { "@id": `${SITE_URL}/blog/sizzle-dining-2026-menus#article` },
      inLanguage: "en-US",
    },
  ],
};

export const statesOfSummerSchema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "states-of-summer",
      "States of Summer | A Culinary Journey Across America"
    ),
    webpageSchema(
      "blog",
      "States of Summer | A Culinary Journey Across America | Bleu Provence",
      "Beginning June 11, 2026, Chef Gaspard invites guests to discover States of Summer, a weekly three-course dining experience celebrating iconic American state specialties reimagined through French and Mediterranean cuisine.",
      "states-of-summer",
      "event"
    ),
    ...createEventImages("states-of-summer", [
      {
        path: "/images/schema/states-of-summer/states-of-summer-16x9.jpg",
        width: 550,
        height: 309,
        caption: "States of Summer culinary series at Bleu Provence",
      },
      {
        path: "/images/schema/states-of-summer/states-of-summer-4x3.jpg",
        width: 489,
        height: 367,
        caption: "States of Summer culinary series at Bleu Provence",
      },
      {
        path: "/images/schema/states-of-summer/states-of-summer-1x1.jpg",
        width: 367,
        height: 367,
        caption: "States of Summer culinary series at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/states-of-summer#article`,
      url: `${SITE_URL}/blog/states-of-summer`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: { "@id": `${SITE_URL}/blog/states-of-summer#webpage` },
      headline: "States of Summer | A Culinary Journey Across America",
      alternativeHeadline:
        "Weekly $52.99 Three-Course American Regional Menus Reimagined in French-Mediterranean Style",
      description:
        "Every Thursday through Saturday from June through August 2026, Chef Gaspard presents States of Summer: a weekly $52.99 three-course menu plus Rosé Lemonade showcasing regional American flavors through French-Mediterranean cuisine.",
      image: [
        { "@id": `${SITE_URL}/blog/states-of-summer#primaryimage` },
        { "@id": `${SITE_URL}/blog/states-of-summer#image1` },
        { "@id": `${SITE_URL}/blog/states-of-summer#image2` },
      ],
      about: [
        {
          "@type": "Thing",
          name: "American cuisine",
          sameAs: "https://en.wikipedia.org/wiki/American_cuisine",
        },
        {
          "@type": "Thing",
          name: "French cuisine",
          sameAs: "https://en.wikipedia.org/wiki/French_cuisine",
        },
      ],
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-06-01T12:00:00-04:00",
      dateModified: "2026-08-25T12:00:00-04:00",
      inLanguage: "en-US",
      wordCount: 1468,
      articleSection: "Events",
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/states-of-summer#event`,
      name: "States of Summer – A Culinary Journey Across America",
      description:
        "Seasonal Thursday–Saturday three-course dinner series with Rosé Lemonade ($52.99 per person) featuring regional American state specialties reimagined through French-Mediterranean cuisine.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/states-of-summer`,
      image: [
        { "@id": `${SITE_URL}/blog/states-of-summer#primaryimage` },
        { "@id": `${SITE_URL}/blog/states-of-summer#image1` },
        { "@id": `${SITE_URL}/blog/states-of-summer#image2` },
      ],
      startDate: "2026-06-11T17:00:00-04:00",
      endDate: "2026-08-31T22:00:00-04:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "Offer",
        price: 52.99,
        priceCurrency: "USD",
        availability: "https://schema.org/SoldOut",
        validFrom: "2026-06-01",
        validThrough: "2026-08-31",
        url: RESY_URL,
      },
      subjectOf: { "@id": `${SITE_URL}/blog/states-of-summer#article` },
      inLanguage: "en-US",
    },
  ],
};

export const valentinesDay2026Schema = {
  "@context": "https://schema.org",
  "@graph": [
    websiteRef,
    restaurantRef,
    authors.thomasCariot,
    authors.gaspardToulouppe,
    breadcrumbSchema(
      "valentines-day-specials",
      "A Valentine's Day Feast at Bleu Provence"
    ),
    webpageSchema(
      "blog",
      "A Valentine's Day Feast at Bleu Provence | Bleu Provence",
      "Indulge in an evening of timeless romance with our exclusive Valentine's Day Special Menu, a $90 three-course prix fixe supplement offered on Saturday, February 14, 2026.",
      "valentines-day-specials",
      "event"
    ),
    ...createEventImages("valentines-day-specials", [
      {
        path: "/images/schema/valentines-day-specials/valentines-day-specials-16x9.jpg",
        width: 640,
        height: 360,
        caption: "Valentine's Day dining at Bleu Provence",
      },
      {
        path: "/images/schema/valentines-day-specials/valentines-day-specials-4x3.jpg",
        width: 569,
        height: 427,
        caption: "Valentine's Day dining at Bleu Provence",
      },
      {
        path: "/images/schema/valentines-day-specials/valentines-day-specials-1x1.jpg",
        width: 427,
        height: 427,
        caption: "Valentine's Day dining at Bleu Provence",
      },
    ]),
    {
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/valentines-day-specials#article`,
      url: `${SITE_URL}/blog/valentines-day-specials`,
      isPartOf: { "@id": `${SITE_URL}/blog#webpage` },
      mainEntityOfPage: {
        "@id": `${SITE_URL}/blog/valentines-day-specials#webpage`,
      },
      headline: "A Valentine's Day Feast at Bleu Provence",
      alternativeHeadline:
        "Exclusive $90 Three-Course Provençal Valentine's Day Menu – February 14, 2026",
      description:
        "Celebrate Valentine's Day on Saturday, February 14, 2026 from 1:00 PM to 10:00 PM at Bleu Provence with an exclusive $90 three-course prix fixe menu featuring Smoked Duck Breast, Lobster Bisque, Ora King Salmon Koulibiac, and Grilled Lamb Chop.",
      image: [
        { "@id": `${SITE_URL}/blog/valentines-day-specials#primaryimage` },
        { "@id": `${SITE_URL}/blog/valentines-day-specials#image1` },
        { "@id": `${SITE_URL}/blog/valentines-day-specials#image2` },
      ],
      about: {
        "@type": "Thing",
        name: "Valentine's Day",
        sameAs: "https://en.wikipedia.org/wiki/Valentine%27s_Day",
      },
      author: { "@id": `${SITE_URL}/#thomas-cariot` },
      publisher: { "@id": `${SITE_URL}/#restaurant` },
      datePublished: "2026-01-25T12:00:00-05:00",
      dateModified: "2026-01-25T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 307,
      articleSection: "Events",
    },
    {
      "@type": "FoodEvent",
      "@id": `${SITE_URL}/blog/valentines-day-specials#event`,
      name: "A Valentine's Day Feast at Bleu Provence",
      description:
        "Exclusive $90 three-course prix fixe Valentine's Day celebration served from 1:00 PM to 10:00 PM on Saturday, February 14, 2026 at Bleu Provence.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: `${SITE_URL}/blog/valentines-day-specials`,
      image: [
        { "@id": `${SITE_URL}/blog/valentines-day-specials#primaryimage` },
        { "@id": `${SITE_URL}/blog/valentines-day-specials#image1` },
        { "@id": `${SITE_URL}/blog/valentines-day-specials#image2` },
      ],
      startDate: "2026-02-14T13:00:00-05:00",
      endDate: "2026-02-14T22:00:00-05:00",
      organizer: { "@id": `${SITE_URL}/#restaurant` },
      performer: { "@id": `${SITE_URL}/#gaspard-toulouppe` },
      location: { "@id": `${SITE_URL}/#restaurant` },
      offers: {
        "@type": "Offer",
        price: 90,
        priceCurrency: "USD",
        availability: "https://schema.org/SoldOut",
        validFrom: "2026-01-25",
        validThrough: "2026-02-14",
        url: RESY_URL,
      },
      subjectOf: { "@id": `${SITE_URL}/blog/valentines-day-specials#article` },
      inLanguage: "en-US",
    },
  ],
};
