export const FAQSchema = () => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.bleuprovencenaples.com/#faq",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is Bleu Provence?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Bleu Provence is a family-owned French bistro in Naples, Florida, serving authentic Provençal cuisine, farm-to-table dishes, and more than 3,000 terroir wines."
        }
      },
      {
        "@type": "Question",
        name: "Where is Bleu Provence located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Bleu Provence is located at 1234 8th street south, Naples, FL 34102."
        }
      },
      {
        "@type": "Question",
        name: "Does Bleu Provence accept reservations?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, reservations can be made through Resy."
        }
      },
      {
        "@type": "Question",
        name: "What type of cuisine does Bleu Provence serve?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Authentic Provençal cuisine from our 65-acre organic farm, featuring traditional French bistro dishes made with fresh, seasonal ingredients and sun-ripened Provençal flavors."
        }
      },
      {
        "@type": "Question",
        name: "Does Bleu Provence have its own farm?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, our 65-acre organic farm in Corkscrew Swamp supplies fresh produce grown without chemicals or pesticides, following natural lunar cycles for optimal flavor and freshness."
        }
      },
      {
        "@type": "Question",
        name: "Does Bleu Provence have a wine cellar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Bleu Provence features an award-winning wine cellar with over 3,000 bottles."
        }
      }
    ]
  })