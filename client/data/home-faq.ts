export interface HomeFaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOME_FAQ_ITEMS: readonly HomeFaqItem[] = [
  {
    id: "location",
    question: "Where is Bleu Provence located in Naples, FL?",
    answer:
      "Bleu Provence is located at 1234 8th Street South in Crayton Cove, Old Naples, just minutes from 5th Avenue South and downtown Naples.",
  },
  {
    id: "reservations",
    question: "Do I need a reservation, and how can I book a table?",
    answer:
      "Reservations are strongly recommended, especially during season. You may reserve online anytime through Resy or by calling us directly at (239) 261-8239.",
  },
  {
    id: "valet-parking",
    question: "Is valet parking available?",
    answer:
      "Yes, complimentary valet parking is available nightly from November through May, and on Fridays and Saturdays from June through October.",
  },
  {
    id: "dress-code",
    question: "What is the dress code at Bleu Provence?",
    answer:
      "We embrace a refined, business casual ambiance. We kindly ask guests to refrain from wearing t-shirts, athletic shoes, flip-flops, caps, shorts, or torn or faded denim.",
  },
  {
    id: "dietary-preferences",
    question: "Can you accommodate gluten-free or other dietary preferences?",
    answer:
      "Yes. Because Chef Gaspard Toulouppe prepares our sauces and dishes from scratch using fresh, unprocessed ingredients, we are pleased to accommodate gluten-free and other dietary needs—simply note your request when reserving or inform your server.",
  },
  {
    id: "private-events",
    question: "Do you host private wine tastings or private dining events?",
    answer:
      "Yes. Bleu Provence offers intimate private dining spaces, our garden patio, and our award-winning Wine Cellar for private dinners, wine tastings, weddings, and corporate gatherings. Visit our Private Events page or call (239) 261-8239 to inquire.",
  },
] as const;
