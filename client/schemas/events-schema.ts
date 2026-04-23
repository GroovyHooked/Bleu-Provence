import { breadcrumbSchema, webpageSchema } from "./articles-schema";
import { restaurantRef } from "./schema-constants";

export const doverSoleSchema = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbSchema(
      "dover-sole",
      "Chef Gaspard’s Signature Dover Sole Meunière – Fridays This Season"
    ),
    webpageSchema(
      "blog",
      "Chef Gaspard’s Signature Dover Sole Meunière – Fridays This Season",
      "Every Friday evening, Chef Gaspard presents his signature Dover Sole Meunière — served with potato purée, seasonal vegetables and a lemon caper sauce.",
      "dover-sole",
      "event"
    ),
    restaurantRef,
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/dover-sole/dover-sole-16x9.jpg",
      width: 1896,
      height: 1066,
      caption: "Chef Gaspard’s Signature Dover Sole Meunière"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/dover-sole/dover-sole-4x3.jpg",
      width: 1686,
      height: 1264,
      caption: "Chef Gaspard’s Signature Dover Sole Meunière"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/dover-sole/dover-sole-1x1.jpg",
      width: 1264,
      height: 1264,
      caption: "Chef Gaspard’s Signature Dover Sole Meunière"
    },
    // ── Blog Post ─────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#article",
      headline: "Chef Gaspard's Signature Dover Sole Meunière – Fridays This Season",
      alternativeHeadline: "Dover Sole Meunière Filets, Classic French Technique, Every Friday at Bleu Provence",
      description: "Every Friday evening, Chef Gaspard presents his signature Dover Sole Meunière — served with potato purée, seasonal vegetables and a lemon caper sauce.",
      url: "https://www.bleuprovencenaples.com/blog/dover-sole",
      articleBody: "The Return of a French Classic: Dover Sole Meuni\u00e8re\n\nEvery Friday evening throughout the winter season \u2014 while fresh Dover sole remains available.\n\nFew dishes embody French culinary tradition as gracefully as the Dover Sole Meuni\u00e8re. Its elegance lies in its apparent simplicity \u2014 a delicately floured fillet, gently pan-seared in clarified butter, then finished with a touch of lemon and fresh parsley. Each step demands patience, precision, and a reverence for authentic technique \u2014 qualities that define Chef Gaspard's kitchen.\n\nA Timeless Ritual, Revived Weekly\n\nIn response to overwhelming praise from our guests, Chef Gaspard is pleased to offer this signature creation every Friday evening during the winter months. The fish is cooked whole and expertly filleted in the kitchen before service \u2014 ensuring perfect texture and presentation with every dish.\n\nEach Dover sole is sourced with uncompromising attention to freshness and provenance. As with all our seafood, availability is strictly limited, ensuring an experience defined by quality and refinement rather than quantity.\n\nAn Expression of Pure Proven\u00e7al Elegance\n\nServed with potato pur\u00e9e and seasonal fish vegetables, finished with a lemon caper sauce that highlights the fish's delicate sweetness, the Sole Meuni\u00e8re evokes the soul of southern France: sun, sea, and a cuisine rooted in authentic terroir.\n\nOur sommeliers will gladly curate the perfect pairing from our cellar of over 3,000 wines \u2014 a Chablis for its pure precision and classic freshness, a Sancerre for its vibrant, coastal minerality, or a Meursault or other fine white Burgundy for its refined richness and buttery depth. Each selection enhances the Sole Meuni\u00e8re's delicate harmony of lemon and beurre noisette.\n\nReserve Your Table\n\nJoin us this Friday and each Friday evening throughout the season \u2014 while fresh Dover sole remains available \u2014 for this timeless expression of French gastronomy. Availability is limited; early reservations are highly recommended.\n\nDover Sole Meuni\u00e8re \u2014 Market Price",
      inLanguage: "en-US",
      datePublished: "2026-03-08T12:00:00-05:00",
      dateModified: "2026-03-08T12:00:00-05:00",
      wordCount: 311,
      articleSection: "Events",
      
      author: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#thomas-cariot",
        name: "Thomas Cariot",
        jobTitle: "Digital Marketing Manager",
        worksFor: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        sameAs: [
          "https://www.facebook.com/thomas.cariot.1",
          "hhttps://www.instagram.com/groovyhooked/",
          "https://www.linkedin.com/in/thomas-cariot/"
        ]
      },

      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant",
      },

      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#webpage",
      },
      image:[ 
        {"@id": "https://www.bleuprovencenaples.com/blog/dover-sole#primaryimage"},
        {"@id": "https://www.bleuprovencenaples.com/blog/dover-sole#image1"},
        {"@id": "https://www.bleuprovencenaples.com/blog/dover-sole#image2"}
      ],

      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/blog#webpage"
      },
      
      about: {
         "@type": "Thing",
         name: "Sole Meunière",
         sameAs: "https://en.wikipedia.org/wiki/Sole_meunière"
      },

    },
    // ── FoodEvent ─────────────────────────────────────────────
    {
      "@type": "FoodEvent",
      "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#event",
      name: "Chef Gaspard's Signature Dover Sole Meunière",
      description:
        "Served with potato purée and seasonal fish vegetables, finished with a lemon caper sauce that highlights the fish's delicate sweetness. Every Friday evening while fresh Dover sole is available.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: "https://www.bleuprovencenaples.com/blog/dover-sole",
      startDate: "2026-01-01T17:00:00-05:00",
      endDate: "2026-04-15T22:00:00-04:00",
      image:[ 
        {"@id": "https://www.bleuprovencenaples.com/blog/dover-sole#primaryimage"},
        {"@id": "https://www.bleuprovencenaples.com/blog/dover-sole#image1"},
        {"@id": "https://www.bleuprovencenaples.com/blog/dover-sole#image2"}
      ],
      organizer: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      location: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1W",
        byDay: "https://schema.org/Friday",
        startDate: "2026-01-01",
        startTime: "17:00:00",
        endDate: "2026-04-15",
        endTime: "22:00:00",
        scheduleTimezone: "America/New_York"
      },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/LimitedAvailability",
        validFrom: "2026-01-01",
        validThrough: "2026-04-15",
        url: "https://www.bleuprovencenaples.com/blog/dover-sole",
        priceCurrency: "USD",
        price: 87.99,
        description:
          "No cover charge — Dover Sole dish available during Friday dinner service."
      },
      subjectOf: {
        "@id": "https://www.bleuprovencenaples.com/blog/dover-sole#article"
      },
      inLanguage: "en-US"
    },
  ],
};

export const happyHourSchema = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbSchema(
      "happy-hour",
      "Exclusive Happy Hour: Joie de Vivre at Bleu Provence"
    ),
    webpageSchema(
      "blog",
      "Exclusive Happy Hour: Joie de Vivre at Bleu Provence",
      "Daily ritual at the bar from 5pm to 6pm: $10 featured glasses of wine, $12 specialty cocktails and small bites. French elegance meets discreet conviviality.",
      "happy-hour",
      "event"
    ),
    restaurantRef,
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/happy-hour/cocktails-16x9.jpg",
      width: 1898,
      height: 1067,
      caption: "Cocktails at Bleu Provence"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/happy-hour/cocktails-4x3.jpg",
      width: 1686,
      height: 1264,
      caption: "Cocktails at Bleu Provence"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/happy-hour/cocktails-1x1.jpg",
      width: 1200,
      height: 1200,
      caption: "Cocktails at Bleu Provence"
    },
    // ── Blog Post ─────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#article",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/blog#webpage"
      },
      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#webpage",
      },
      headline: "Exclusive Happy Hour: Joie de Vivre at Bleu Provence",
      description:
        "Daily ritual at the bar from 5pm to 6pm: $10 featured glasses of wine, $12 specialty cocktails and small bites. French elegance meets discreet conviviality.",
      articleBody: "At Bleu Provence, we believe life's most refined pleasures deserve to be celebrated daily. It is in this spirit that we invite you to join our daily ritual: Happy Hour at the bar, from 5 PM to 6 PM, where French elegance meets warm and discreet conviviality.\n\nBleu Provence Happy Hour \u2013 Daily from 5 PM to 6 PM\n\nSettle in at the counter and let yourself be enveloped by the intimate ambiance that has been the signature of our French house for over twenty years.\n\nExclusive offer at the bar\n\nGlasses of wine at $10. A curated selection including Rivarose Brut Ros\u00e9, Sommariva Prosecco di Conegliano-Valdobbiadene Superiore Brut N.V., Honig Sauvignon Blanc 2023, Ch\u00e2teau Ducasse 2023, Alexander Valley Chardonnay 2023, Bonanza Cabernet Sauvignon, and Domaine Sanssouci Grenache-Syrah 2021.\n\nSignature cocktails at $12: Black Cherry Cosmo with black cherry infused vodka, Cointreau, cranberry, and lime; Aperol Spritz with Aperol, Sommariva Prosecco, and club soda; Lychee Margarita with tequila, Cointreau, lime, and JF Haden lychee liquor; 11even Vodka Martini straight-up or on-the-rocks.\n\nBar bites from $8 to $13: Cheese Plate with Fourme d'Ambert, Truffle Pecorino, Aged Comt\u00e9, condiments, confit, and bread ($13); Lysielle's Quiche Lorraine with bacon and Gruy\u00e8re ($10); Escargots in white Burgundy, garlic, parsley butter ($13); Crispy Pistou Goat Cheese Salad with arugula, apple, snow peas, shallots, pancetta, almonds, honey mustard vinaigrette ($12); Mesclun Salad with cantaloupe, cucumbers, cherry tomatoes, shallots, Mediterranean olives, balsamic basil vinaigrette ($8); Pan-Grilled Mussels with lemon, garlic, parsley ($12); Parmesan Pomme Frites ($8); Truffle Fries ($10).\n\nWhy is our Happy Hour different?\n\nAt Bleu Provence, Happy Hour isn't a noisy discount, but an elegant interlude designed for our regulars and visiting connoisseurs.\n\nIt's the hour when the sun sets over Naples, conversations gently come to life, and we savor the present moment with the same attention we give to each of our star-rated dishes.\n\nWhether you're finishing a day of shopping in Naples' boutiques, meeting a long-time friend, or simply wishing to extend the sweetness of a Florida afternoon, our bar becomes your space for conviviality.\n\nReserve Your Moment of Joie de Vivre\n\nNo reservation is required for Happy Hour \u2013 simply push open the door and let yourself be guided.\n\nCome celebrate the most beautiful hour of the day with us.\n\nSee you soon, over a drink.",
      image: [
        {"@id": "https://www.bleuprovencenaples.com/blog/happy-hour#primaryimage"},
        {"@id": "https://www.bleuprovencenaples.com/blog/happy-hour#image1"},
        {"@id": "https://www.bleuprovencenaples.com/blog/happy-hour#image2"},
      ],
      about: {
        "@type": "Thing",
        name: "Happy Hour",
        sameAs: "https://en.wikipedia.org/wiki/Happy_hour"
      },
      author: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#thomas-cariot",
        name: "Thomas Cariot",
        jobTitle: "Digital Marketing Manager",
        worksFor: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        sameAs: [
          "https://www.facebook.com/thomas.cariot.1",
          "hhttps://www.instagram.com/groovyhooked/",
          "https://www.linkedin.com/in/thomas-cariot/"
        ]
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant",
      },
      datePublished: "2025-11-01T12:00:00-05:00",
      dateModified: "2025-11-01T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 396,

      articleSection: "Events"
    },

    // ── Event ─────────────────────────────────────────────
    {
      "@type": "FoodEvent",
      "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#event",
      name: "Exclusive Happy Hour at Bleu Provence",
      description:
        "Daily ritual at the bar from 5 pm to 6 pm: $10 featured glasses of wine, $12 specialty cocktails and small bites. French elegance meets discreet conviviality. Typical Age Range: 21+",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: "https://www.bleuprovencenaples.com/blog/happy-hour",
      startDate: "2026-01-01T17:00:00-05:00",
      endDate: "2026-12-31T18:00:00-05:00",
      image: [
        {"@id": "https://www.bleuprovencenaples.com/blog/happy-hour#primaryimage"},
        {"@id": "https://www.bleuprovencenaples.com/blog/happy-hour#image1"},
        {"@id": "https://www.bleuprovencenaples.com/blog/happy-hour#image2"},
      ],
      organizer: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      location: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1D",
        byDay: [
          "https://schema.org/Monday",
          "https://schema.org/Tuesday",
          "https://schema.org/Wednesday",
          "https://schema.org/Thursday",
          "https://schema.org/Friday",
          "https://schema.org/Saturday",
          "https://schema.org/Sunday",
        ],
        startTime: "17:00:00",
        endTime: "18:00:00",
        startDate: "2026-01-01",
        endDate: "2026-12-31",
        scheduleTimezone: "America/New_York"
      },
      offers: [
        {
          "@type": "Offer",
          name: "Glass of Wine",
          url: "https://www.bleuprovencenaples.com/blog/happy-hour",
          validFrom: "2025-11-01",
          validThrough: "2026-12-31",
          price: 10.00,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          name: "Signature Cocktails",
          url: "https://www.bleuprovencenaples.com/blog/happy-hour",
          validFrom: "2025-11-01",
          validThrough: "2026-12-31",
          price: 12.00,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          name: "Parmesan Pomme Frites",
          url: "https://www.bleuprovencenaples.com/blog/happy-hour",
          validFrom: "2025-11-01",
          validThrough: "2026-12-31",
          price: 8.00,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock"
        },
        {
          "@type": "Offer",
          name: "Escargots",
          url: "https://www.bleuprovencenaples.com/blog/happy-hour",
          validFrom: "2025-11-01",
          validThrough: "2026-12-31",
          price: 13.00,
          priceCurrency: "USD",
          availability: "https://schema.org/InStock"
        }
      ],
      subjectOf: {
        "@id": "https://www.bleuprovencenaples.com/blog/happy-hour#article",
      },
      inLanguage: "en-US"
    },
  ],
};

export const earlyDiningSchema = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumbSchema("early-dining", "Discover Early Dining at Bleu Provence"),
    webpageSchema(
      "blog",
      "Discover Early Dining at Bleu Provence",
      "Join us daily from 5 to 6 pm and enjoy 20% off the entire menu at Bleu Provence, Naples' French fine dining destination.",
      "early-dining",
      "event"
    ),
    restaurantRef,
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/early-dining#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/early-dining/early-dining-16x9.jpg",
      width: 1870,
      height: 1052,
      caption: "Dishes on a table"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/early-dining#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/early-dining/early-dining-4x3.jpg",
      width: 1402,
      height: 1052,
      caption: "Dishes on a table"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/early-dining#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/early-dining/early-dining-1x1.jpg",
      width: 1052,
      height: 1052,
      caption: "Dishes on a table"
    },
    // ── Blog Post ─────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/early-dining#article",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/blog#webpage"
      },
      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/early-dining#webpage"
      },
      headline: "Discover Early Dining at Bleu Provence",
      description:
        "Join us daily from 5 to 6 pm and enjoy 20% off the entire menu at Bleu Provence, Naples' French fine dining destination.",
      articleBody: "20% off the entire menu, every day from 5:00 PM to 5:30 PM.\n\nAt Bleu Provence, we believe elegance doesn't have to wait for late hours to express itself. That's why we are delighted to offer you, every day, our Early Dining Experience: an exceptional 20% discount on the entire menu, for any dinner started between 5:00 PM and 5:30 PM.\n\nA privileged moment, designed for you\n\nImagine yourself settled in our intimate dining room, bathed in the soft glow of twilight, as the first aromas of our Proven\u00e7al cuisine envelop you. Pan-Seared Grouper, Duck Leg Confit, perfectly cooked Wagyu Beef Sirloin\u2026 All our signature dishes, all our starters, all our desserts are offered at a 20% discount, without any exception.\n\nThis exclusive time slot was designed for those who love to savor the tranquility of a dinner in the very early evening: natural light still present, particularly attentive service, and the certainty of fully enjoying every moment before the dining room fully comes to life.\n\nEarly Dining Offer Terms \u2013 Transparency and Elegance\n\nReservation or arrival between 5:00 PM and 5:30 PM. The entire order must be placed before 5:15 PM (we want you to fully enjoy your evening without constraint). Offer valid only for dine-in. Cannot be combined with any other discount or promotion. Not valid on holidays and during certain special events.\n\nWhy our regulars already love Early Dining\n\n\"It has become our Wednesday ritual: we arrive at 5:00 PM, have an aperitif at the counter, then sit down to enjoy the full menu at a price rarely seen in a restaurant of this caliber. The service is even more personalized at that time.\" \u2013 Mr. & Mrs. Richard L., long-time members, Port Royal.\n\nReserve your Early Dining table now\n\nReserve by Phone: (239) 261-8239 \u2013 Open daily from 5:00 PM.\n\nOffer valid every day, excluding holidays, until further notice.\n\nWe look forward to welcoming you earlier for an even more intimate and generous Bleu Provence experience.\n\nSee you very soon,",
      image: [
        {"@id": "https://www.bleuprovencenaples.com/blog/early-dining#primaryimage"},
        {"@id": "https://www.bleuprovencenaples.com/blog/early-dining#image1"},
        {"@id": "https://www.bleuprovencenaples.com/blog/early-dining#image2"},
      ],
      author: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#thomas-cariot",
        name: "Thomas Cariot",
        jobTitle: "Digital Marketing Manager",
        worksFor: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        sameAs: [
          "https://www.facebook.com/thomas.cariot.1",
          "hhttps://www.instagram.com/groovyhooked/",
          "https://www.linkedin.com/in/thomas-cariot/"
        ]
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant",
      },
      datePublished: "2026-01-01T12:00:00-05:00",
      dateModified: "2026-01-01T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 339,

      articleSection: "Events"
    },
    // ── FoodEvent ─────────────────────────────────────────────
    {
      "@type": "FoodEvent",
      "@id": "https://www.bleuprovencenaples.com/blog/early-dining#event",
      name: "Discover Early Dining at Bleu Provence",
      description:
        "Every day from 5 pm to 6 pm, enjoy 20% off the entire menu. A refined French dining experience at a gentler pace, before the evening rush.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: "https://www.bleuprovencenaples.com/blog/early-dining",
      startDate: "2026-01-01T17:00:00-05:00",
      endDate: "2026-12-31T18:00:00-05:00",
      image: [
        {"@id": "https://www.bleuprovencenaples.com/blog/early-dining#primaryimage"},
        {"@id": "https://www.bleuprovencenaples.com/blog/early-dining#image1"},
        {"@id": "https://www.bleuprovencenaples.com/blog/early-dining#image2"},
      ],
      organizer: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      location: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      eventSchedule: {
        "@type": "Schedule",
        repeatFrequency: "P1D",
        byDay: [
          "https://schema.org/Monday",
          "https://schema.org/Tuesday",
          "https://schema.org/Wednesday",
          "https://schema.org/Thursday",
          "https://schema.org/Friday",
          "https://schema.org/Saturday",
          "https://schema.org/Sunday"
        ],
        startTime: "17:00:00",
        endTime: "18:00:00",
        startDate: "2026-01-01",
        endDate: "2026-12-31",
        scheduleTimezone: "America/New_York"
      },
      offers: {
        "@type": "Offer",
        name: "Early Dining – 20 % Off Entire Menu",
        url: "https://www.bleuprovencenaples.com/blog/early-dining",
        price: 0,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        description: "20% off the entire menu for dinner started between 5:00 PM and 5:30 PM",
        validFrom: "2025-11-01",
        validThrough: "2026-12-31"
      },
      subjectOf: {
        "@id": "https://www.bleuprovencenaples.com/blog/early-dining#article"
      },
      inLanguage: "en-US",
    }
  ]
};


export const beefWellingtonEventSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ── BreadcrumbList ──────────────────────────────────────
    breadcrumbSchema("beef-wellington", "Chef Gaspard's Wagyu Beef Wellington Returns | March 29, 2026"),

    // ── WebPage ─────────────────────────────────────────────
    webpageSchema(
      "blog", 
      "Chef Gaspard's Wagyu Beef Wellington Returns | March 29, 2026", 
      "Experience the culinary artistry of Beef Wellington, a timeless French classic, prepared with the finest ingredients and served with seasonal accompaniments. A special event at Bleu Provence.", 
      "beef-wellington",
      "event"
    ),
    restaurantRef,
    // ── ImageObject 1 ─────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-16x9.jpg",
      width: 1599,
      height: 899,
      caption: "Beef Wellington at Bleu Provence"
    },
    // ── ImageObject 2 ─────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-4x3.jpg",
      width: 1599,
      height: 1199,
      caption: "Beef Wellington at Bleu Provence"
    },
    // ── ImageObject 3 ─────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/beef-wellington/beef-wellington-1x1.jpg",
      width: 1200,
      height: 1200,
      caption: "Beef Wellington at Bleu Provence"
    },

    // ── Blog Post ─────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#article",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/blog#webpage"
      },
      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#webpage"
      },
      headline: "Chef Gaspard's Wagyu Beef Wellington Returns",
      alternativeHeadline: "A Timeless French Classic Reimagined with Wagyu Beef",
      description:
        "Experience the culinary artistry of Beef Wellington, a timeless French classic, prepared with the finest ingredients and served with seasonal accompaniments.",
      articleBody:
        "There are dishes that mark an evening, and there are those that mark a season. On March 29, 2026, Bleu Provence presents one of Naples' most anticipated culinary events: the return of Chef Gaspard's Homemade Wagyu Beef Wellington \u2014 offered for a single evening only. For those who have long awaited its return, the date has been set.\n\nA Dish Forged Between Two Culinary Worlds\n\nFew preparations carry the weight of history that a Beef Wellington does. Born of English grandeur \u2014 believed to honor Arthur Wellesley, the first Duke of Wellington, and his victory at the Battle of Waterloo in 1815 \u2014 the dish draws its deeper soul from a French tradition: the filet de boeuf en cro\u00fbte, a technique rooted in the precision of classical French cuisine. It is, at its heart, a dish that belongs to both worlds \u2014 and it is precisely in that dialogue that Chef Gaspard has found his finest expression.\n\nAt Bleu Provence, this is not simply a recipe executed. It is a statement of savoir-faire.\n\nChef Gaspard's Proven\u00e7al Interpretation\n\nThe Architecture of a Masterpiece\n\nAt the center of this preparation lies a center-cut Wagyu filet \u2014 prized for its natural tenderness and the depth of flavor that only this breed consistently delivers. Seared to a deep mahogany crust to seal in its natural juices, the filet is then coated with a mushroom duxelles meticulously worked with shallots, thyme, garlic and a whisper of truffle \u2014 before being flamb\u00e9ed with Pastis, a quietly deliberate gesture that anchors the dish in the spirit of Provence.\n\nThin slices of Jambon de Bayonne form a delicate, savory veil before the entire preparation is enveloped in Chef Gaspard's hand-rolled, butter-rich puff pastry and baked to deep golden perfection.\n\nThe result: flawless medium-rare slices, rested with the patience the dish demands.\n\nWhat Arrives at Your Table\n\nEach portion is presented alongside: Grilled asparagus spears, finished with lemon-infused olive oil \u2014 a reflection of Bleu Provence's enduring commitment to seasonal, garden-fresh produce; A silken morel mushroom sauce reduction \u2014 the quiet signature that guests return for, season after season.\n\nTogether, these elements compose a meal that is simultaneously grand and intimate: the English classic, refined through the lens of French haute cuisine.\n\nMarch 29, 2026 \u2013 An Evening of Rare Distinction\n\nThis is not a recurring event. Chef Gaspard has chosen to bring back his celebrated Beef Wellington for one evening only, making March 29 a date of singular importance on the Bleu Provence calendar. Availability is strictly limited by design \u2014 to preserve the integrity of each preparation and the quiet intimacy that defines an evening here.\n\nDate: Sunday, March 29, 2026. Service hours: Dinner \u00b7 5:00 PM \u2013 9:00 PM. Price: $71.99 per portion. Availability: Strictly limited \u2014 advance reservation strongly advised. Location: 1234 8th Street South, Naples, FL 34102.\n\nIdeal for anniversaries, milestone celebrations, or the simple and profound pleasure of an exceptional meal shared with those who matter.\n\nThe Perfect Wine Pairing\n\nNo great dish stands alone. Our sommeliers \u2014 guardians of one of Naples' most distinguished wine cellars, with over 3,000 references and more than two decades of prestigious recognition \u2014 will be pleased to guide your selection. For the richness and complexity of the Wagyu Wellington, the classic pairings hold singular truth: Saint-\u00c9milion Grand Cru or Pomerol (Bordeaux) \u2014 ripe fruit, silky tannins, and mineral depth that complement the Wagyu's marbling with refinement; Barolo Riserva (Piedmont) \u2014 firm structure, earthy complexity, and notes of truffle and leather that mirror the duxelles beautifully; Grand Cru Burgundy (Gevrey-Chambertin) \u2014 for those who favor elegance and restraint over sheer power.\n\nA final note from Chef Gaspard: \"I cook this Wellington the way it was meant to be experienced \u2014 with generosity, precision, and joy. I look forward to sharing it with you one more time this season.\"\n\nBleu Provence \u2013 Naples, Florida",
      image: [
        {"@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#primaryimage"},
        {"@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image1"},
        {"@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image2"},
      ],
      about: {
        "@type": "Thing",
        name: "Beef Wellington",
        sameAs: "https://en.wikipedia.org/wiki/Beef_Wellington"
      },
      author: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#thomas-cariot",
        name: "Thomas Cariot",
        jobTitle: "Digital Marketing Manager",
        worksFor: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        sameAs: [
          "https://www.facebook.com/thomas.cariot.1",
          "hhttps://www.instagram.com/groovyhooked/",
          "https://www.linkedin.com/in/thomas-cariot/"
        ]
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      datePublished: "2026-03-22T12:00:00-05:00",
      dateModified: "2026-03-22T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 668,
      
      articleSection: "Events"
    },

    // ── Event ───────────────────────────────────────────────
    {
      "@type": "FoodEvent",
      "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#event",
      name: "Chef Gaspard's Wagyu Beef Wellington Returns",
      description:
        "Experience the culinary artistry of Beef Wellington, a timeless French classic, prepared with the finest ingredients and served with seasonal accompaniments. A special event at Bleu Provence.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: "https://www.bleuprovencenaples.com/blog/beef-wellington",
      image: [
        { "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#primaryimage" },
        { "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image1" },
        { "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#image2" }
      ],
      startDate: "2026-03-29T17:00:00-04:00",
      endDate: "2026-03-29T22:00:00-04:00",
      organizer: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      location: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/LimitedAvailability",
        validFrom: "2026-03-22",
        validThrough: "2026-03-29",
        url: "https://www.resy.com/cities/naples-fl/venues/bleu-provence",
        price: 71.99,
        priceCurrency: "USD",
      },
      subjectOf: {
        "@id": "https://www.bleuprovencenaples.com/blog/beef-wellington#article",
      },
      inLanguage: "en-US",
    }
  ]
}
  
export const easterMenuSchema = {
  "@context": "https://schema.org",
  "@graph": [
    // ── BreadcrumbList ──────────────────────────────────────
    breadcrumbSchema("easter-menu", "Chef Gaspard's Easter Menu | April 5, 2026"),

    // ── Restaurant ──────────────────────────────────────
    restaurantRef,

    // ── WebPage ─────────────────────────────────────────────
    webpageSchema(
      "blog", 
      "Chef Gaspard's Easter Menu | April 5, 2026", 
      "Experience the culinary artistry of Easter menu, prepared with the finest ingredients and served with seasonal accompaniments. A special event at Bleu Provence.", 
      "easter-menu",
      "event"
    ),

    // ── ImageObject ─────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/easter-menu/easter-menu-16x9.jpg",
      width: 1918,
      height: 1079,
      caption: "Easter eggs"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/easter-menu/easter-menu-4x3.jpg",
      width: 1560,
      height: 1170,
      caption: "Easter eggs"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/easter-menu/easter-menu-1x1.jpg",
      width: 1170,
      height: 1170,
      caption: "Easter eggs"
    },

    // ── Blog Post ───────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#article",
      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/blog#webpage"
      },
      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#webpage"
      },
      headline: "Chef Gaspard's Easter Menu | April 5, 2026",
      description: "Experience the culinary artistry of Easter menu, prepared with the finest ingredients and served with seasonal accompaniments. A special event at Bleu Provence.",
      articleBody: "Certain holidays invite more than celebration \u2014 they invite reflection, renewal, and the quiet joy of gathering. On Sunday, April 5, 2026, Bleu Provence honors Easter with a limited three-course prix fixe menu at $90, thoughtfully composed to reflect the elegance and spirit of a Proven\u00e7al spring, and served during our exceptional Easter hours from 2:00 PM to 9:00 PM.\n\nEaster in the Proven\u00e7al Tradition\n\nEaster, or P\u00e2ques, marks the awakening of the land \u2014 where tender lambs graze, green peas reach their first sweetness, and eggs symbolize life renewed. In Provence, these elements are not merely seasonal; they are cultural touchstones, expressed through a cuisine that is both simple and deeply meaningful.\n\nAt Bleu Provence, Chef Gaspard interprets this heritage with restraint and precision \u2014 crafting a menu that evokes spring not through excess, but through balance, clarity, and quiet refinement.\n\nChef Gaspard's Easter Composition\n\nThe Architecture of Renewal\n\nEach course has been carefully conceived to echo the symbols of Easter \u2014 light, growth, and renewal \u2014 expressed through seasonal ingredients and refined technique.\n\nAppetizers: Eggs en Cocotte with Smoked Salmon, delicately finished with chives and Osetra caviar \u2014 a refined expression of Easter\u2019s most enduring symbol; Chilled French Pea Soup * with smoked duck breast julienne and pea-mint salsa \u2014 capturing the brightness of early spring harvests.\n\nEntr\u00e9es: Braised Lamb Shank * in apricot and honey jus, served with rosemary polenta \u2014 a tender homage to Proven\u00e7al tradition; Ora King Salmon Oscar * crowned with crab, b\u00e9arnaise, and grilled asparagus \u2014 an elegant dialogue between sea and season.\n\nDesserts: Chocolate and Strawberry Tart, a delicate balance of richness and freshness; Walnuts Carrot Cake with cream cheese frosting \u2014 a comforting classic, elevated.\n\n* Gluten-free options.\n\nA Thoughtfully Composed Experience\n\nThis $90 prix fixe menu unfolds as a seamless and elegant progression: One appetizer, one entr\u00e9e, and one dessert \u2014 each prepared with precision and seasonality; Gluten-free options clearly marked (*) for a considered and inclusive experience; A limited offering, ensuring each plate receives the full attention it deserves.\n\nHere, Easter is not simply observed \u2014 it is quietly experienced, through taste, texture, and memory.\n\nApril 5, 2026 \u2013 A Moment to Be Reserved\n\nOffered for one evening only, this Easter menu reflects the philosophy of Bleu Provence: intimacy, precision, and authenticity. Seating remains intentionally limited, preserving the calm, refined atmosphere that defines the experience.\n\nDate: Sunday, April 5, 2026. Service hours: 2:00 PM \u2013 9:00 PM. Price: $90 per person (prix fixe). Availability: Strictly limited \u2014 advance reservation strongly advised. Location: 1234 8th Street South, Naples, FL 34102.\n\nIdeal for family gatherings, quiet reflections, or the simple pleasure of sharing a table in the spirit of spring.\n\nA final note from Chef Gaspard: \"Easter at Bleu Provence is a return to essentials \u2014 fresh beginnings on the plate, savored in good company. I look forward to welcoming you on April 5.\"",
      image: [
        {"@id": "https://www.bleuprovencenaples.com/blog/easter-menu#primaryimage"},
        {"@id": "https://www.bleuprovencenaples.com/blog/easter-menu#image1"},
        {"@id": "https://www.bleuprovencenaples.com/blog/easter-menu#image2"},
      ],
      about: {
        "@type": "Thing",
        name: "Easter",
        sameAs: "https://en.wikipedia.org/wiki/Easter"
      },
      author: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#thomas-cariot",
        name: "Thomas Cariot",
        jobTitle: "Digital Marketing Manager",
        worksFor: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        sameAs: [
          "https://www.facebook.com/thomas.cariot.1",
          "hhttps://www.instagram.com/groovyhooked/",
          "https://www.linkedin.com/in/thomas-cariot/"
        ]
      },
      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      datePublished: "2026-03-26T12:00:00-04:00",
      dateModified: "2026-03-26T12:00:00-04:00",
      inLanguage: "en-US",
      wordCount: 497,
      
      articleSection: "Events"
    },

    // ── Event ───────────────────────────────────────────────
    {
      "@type": "FoodEvent",
      "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#event",
      name: "Chef Gaspard's Easter Menu",
      description:
        "Experience the culinary artistry of Easter menu, prepared with the finest ingredients and served with seasonal accompaniments. A special event at Bleu Provence.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: "https://www.bleuprovencenaples.com/blog/easter-menu",
      image: [
        { "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#primaryimage" },
        { "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#image1" },
        { "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#image2" }
      ],
      startDate: "2026-04-05T14:00:00-04:00",
      endDate: "2026-04-05T21:00:00-04:00",
      organizer: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      location: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      offers: {
        "@type": "Offer",
        availability: "https://schema.org/InStock",
        validFrom: "2026-03-26",
        validThrough: "2026-04-05",
        url: "https://www.resy.com/cities/naples-fl/venues/bleu-provence",
        price: 90,
        priceCurrency: "USD",
      },
      subjectOf: {
        "@id": "https://www.bleuprovencenaples.com/blog/easter-menu#article",
      },
      inLanguage: "en-US",
    }
  ]
}

export const mothersDay2026Schema = {
    "@context": "https://schema.org",
  "@graph": [

    // ── BreadcrumbList ──────────────────────────────────────
    breadcrumbSchema(
      "mothers-day",
      "Chef Gaspard's Mother's Day Menu | May 10, 2026"
    ),

    // ── WebPage ─────────────────────────────────────────────
    webpageSchema(
      "blog",
      "Chef Gaspard's Mother's Day Menu | May 10, 2026 | Bleu Provence",
      "Celebrate Mother's Day in Naples, FL at Bleu Provence with an elegant $80 three-course prix fixe menu on Sunday, May 10, 2026, from 4 to 9 PM.",
      "mothers-day",
      "event"
    ),

    // ── Restaurant ──────────────────────────────────────────
    restaurantRef,

    // ── Images ───────────────────────────────────────────────
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#primaryimage",
      url: "https://www.bleuprovencenaples.com/images/schema/mothers-day/mothers-day-16x9.jpg",
      width: 640,
      height: 360,
      caption: "Mother's Day picture"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#image1",
      url: "https://www.bleuprovencenaples.com/images/schema/mothers-day/mothers-day-4x3.jpg",
      width: 569,
      height: 427,
      caption: "Mother's Day picture"
    },
    {
      "@type": "ImageObject",
      "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#image2",
      url: "https://www.bleuprovencenaples.com/images/schema/mothers-day/mothers-day-1x1.jpg",
      width: 426,
      height: 426,
      caption: "Mother's Day picture"
    },

    // ── Blog Post ────────────────────────────────────────────
    {
      "@type": "BlogPosting",
      "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#article",
      headline: "Mother’s Day Menu – Sunday, May 10th",
      alternativeHeadline: "Chef Gaspard’s Mother’s Day Menu: Provençal Specialties, Fresh Ingredients, Elegant Setting",
      description: "Celebrate Mother's Day with a special 3-course menu at Bleu Provence on Sunday, May 10th, 2026. Featuring French Provençal specialties, fresh seasonal ingredients, and an elegant dining experience.",
      url: "https://www.bleuprovencenaples.com/blog/mothers-day",
      datePublished: "2026-03-26T12:00:00-05:00",
      dateModified: "2026-03-26T12:00:00-05:00",
      inLanguage: "en-US",
      wordCount: 311,
      articleSection: "Events",

      author: {
        "@type": "Person",
        "@id": "https://www.bleuprovencenaples.com/#thomas-cariot",
        name: "Thomas Cariot",
        jobTitle: "Digital Marketing Manager",
        worksFor: {
          "@id": "https://www.bleuprovencenaples.com/#restaurant"
        },
        sameAs: [
          "https://www.facebook.com/thomas.cariot.1",
          "hhttps://www.instagram.com/groovyhooked/",
          "https://www.linkedin.com/in/thomas-cariot/"
        ]
      },

      publisher: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },

      mainEntityOfPage: {
        "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#webpage"
      },
      image: [
        { "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#primaryimage" },
        { "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#image1" },
        { "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#image2" }
      ],

      isPartOf: {
        "@id": "https://www.bleuprovencenaples.com/blog#webpage"
      },

      about: {
        "@type": "Thing",
        name: "Mother's Day Menu",
        sameAs: "https://en.wikipedia.org/wiki/Mother's_Day"
      },

      mentions: [
        {
          "@type": "CreativeWork",
          name: "French Provençal Cuisine",
          sameAs: "https://en.wikipedia.org/wiki/French_cuisine"
        },
        {
          "@type": "Thing",
          name: "Seasonal Ingredients",
          sameAs: "https://en.wikipedia.org/wiki/Seasonal_food"
        }
      ]
    },

    // ── FoodEvent ────────────────────────────────────────────
    {
      "@type": "FoodEvent",
      "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#event",
      name: "Mother’s Day Menu",
      description: "Celebrate Mom with a special three-course menu featuring French Provençal specialties, fresh seasonal ingredients, and exclusive offerings for this special occasion.",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      url: "https://www.bleuprovencenaples.com/blog/mothers-day",
      startDate: "2026-05-10T14:00:00-04:00",
      endDate: "2026-05-10T21:00:00-04:00",
      image: [
        { "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#primaryimage" },
        { "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#image1" },
        { "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#image2" }
      ],

      organizer: {
        "@type": "Restaurant",
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      location: {
        "@id": "https://www.bleuprovencenaples.com/#restaurant"
      },
      eventSchedule: {
        "@type": "Schedule",
        startTime: "16:00",
        endTime: "21:00",
        startDate: "2026-05-10",
        endDate: "2026-05-10",
        scheduleTimezone: "America/New_York"
      },
      offers: {
        "@type": "Offer",
        "price": 80.00,
        "priceCurrency": "USD",
        "availability": "https://schema.org/LimitedAvailability",
        "validFrom": "2026-03-26",
        "validThrough": "2026-05-10",
        "url": "https://www.resy.com/cities/naples-fl/venues/bleu-provence"
      },
      subjectOf: {
        "@id": "https://www.bleuprovencenaples.com/blog/mothers-day#article"
      },
      inLanguage: "en-US"
    }
  ]
}
