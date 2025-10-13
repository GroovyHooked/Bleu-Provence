import { useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { ArrowRight, Clock, Gift, MapPin, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import giftcardsImage from "/client/assets/images/gift-cards.png";
import giftcardPaperImage from "/client/assets/images/gift-cards-paper.png";
import giftcardsCardImage from "/client/assets/images/gift-cards-card.png";

const buttonPrimary =
  "inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3 font-semibold text-brand-navy shadow-lg shadow-brand-gold/40 transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold";
const buttonSecondary =
  "inline-flex items-center gap-2 rounded-full border border-brand-gold px-6 py-3 font-semibold text-brand-cream transition duration-300 hover:-translate-y-0.5 hover:bg-brand-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold";

const giftCardImage = giftcardPaperImage;

const bulletPoints = [
  "Digital Gift Cards: Purchase online and instantly email a thoughtful gift to your recipient with just a click.",
  "Physical Gift Cards: Prefer a tangible gift? Contact us to have beautifully packaged cards mailed directly to your recipient.",
];

const highlightCards: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Elevated celebrations",
    description:
      "Mark anniversaries, birthdays, engagements, or milestones with cuisine and wine curated to delight.",
    icon: Gift,
  },
  {
    title: "Flexible scheduling",
    description:
      "Plan an intimate dinner or a future getaway—our gift cards never expire and are redeemable year-round.",
    icon: Clock,
  },
  {
    title: "Bleu Provence experience",
    description:
      "Savor the ambiance of our award-winning cellar, Provençal dishes, and impeccable hospitality.",
    icon: Sparkles,
  },
];

export default function GiftCard() {
  useEffect(() => {
    const previousTitle = document.title;

    const ensureMeta = (name: string) => {
      let element = document.querySelector<HTMLMetaElement>(
        `meta[name="${name}"]`,
      );
      let created = false;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
        created = true;
      }
      return { element, created };
    };

    const descriptionMeta = ensureMeta("description");
    const keywordsMeta = ensureMeta("keywords");

    const previousDescription = descriptionMeta.element.getAttribute("content");
    const previousKeywords = keywordsMeta.element.getAttribute("content");

    const description =
      "Bleu Provence gift cards capture the spirit of Provence with flexible digital and physical options for every celebration.";
    const keywords =
      "Bleu Provence gift cards, digital gift card, physical gift card, Naples dining gift, French bistro gift";

    document.title = "Bleu Provence | Gift Cards";
    descriptionMeta.element.setAttribute("content", description);
    keywordsMeta.element.setAttribute("content", keywords);

    return () => {
      document.title = previousTitle;
      if (previousDescription) {
        descriptionMeta.element.setAttribute("content", previousDescription);
      } else if (descriptionMeta.created) {
        descriptionMeta.element.remove();
      } else {
        descriptionMeta.element.removeAttribute("content");
      }

      if (previousKeywords) {
        keywordsMeta.element.setAttribute("content", previousKeywords);
      } else if (keywordsMeta.created) {
        keywordsMeta.element.remove();
      } else {
        keywordsMeta.element.removeAttribute("content");
      }
    };
  }, []);

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      <section
        id="home"
        className="relative overflow-hidden bg-brand-navy text-brand-cream py-12 md:pb-20"
      >
        <div className="absolute inset-0 opacity-[0.35]" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-navy/95 to-brand-navy/70" />
          <div className="absolute -left-32 top-12 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-brand-gold/15 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 md:px-8">
          <div className="grid gap-16 md:grid-cols-[1.05fr_0.95fr] md:items-center">
            <div className="space-y-8 flex flex-col items-center md:items-start">
              <Reveal className="inline-flex gap-2 rounded-full border border-brand-gold/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.3em] uppercase text-brand-gold/90 w-[230px]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Bleu Provence
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </Reveal>
              <Reveal as="h1" className="font-display text-4xl md:text-5xl">
                Gift Cards
              </Reveal>
              <Reveal className="text-lg leading-relaxed text-brand-cream/90 md:text-xl">
                Delight your loved ones with a Bleu Provence Gift Card—the
                perfect gift for any occasion, any time of year!
              </Reveal>
              <div className="grid gap-4 md:grid-cols-2">
                {bulletPoints.map((point) => (
                  <Reveal
                    key={point}
                    className="flex items-start gap-4 rounded-2xl bg-white/10 px-5 py-4 backdrop-blur shadow-lg shadow-black/5"
                  >
                    <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-gold/20 text-brand-gold">
                      <Gift className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-medium text-brand-cream/90">
                      {point}
                    </span>
                  </Reveal>
                ))}
              </div>
              <Reveal className="text-base leading-relaxed text-brand-cream/85 bg-white/5 rounded-2xl p-4">
                Get Started: Click below to buy a Digital Gift Card or reach out
                to us at (239) 261-8239 or via email for Physical Gift Cards.
              </Reveal>
              <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="https://www.toasttab.com/bleu-provence/giftcards"
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonPrimary,
                    "w-full justify-center sm:w-auto hover:text-white text-center",
                  )}
                >
                  Purchase Digital Gift Card Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="https://www.toasttab.com/bleu-provence/findcard"
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    buttonSecondary,
                    "w-full justify-center sm:w-auto text-center",
                  )}
                >
                  Check Balance / Add Funds
                </a>
              </Reveal>
            </div>
            <Reveal className="relative">
              <div
                className="absolute -inset-6 rounded-[2.75rem]"
                aria-hidden="true"
              />
              <div className="grid gap-6">
                <figure className="relative overflow-hidden rounded-[2.5rem]">
                  <img
                    src={giftCardImage}
                    alt="Bleu Provence Gift Cards"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </figure>
                <figure className="relative flex justify-center overflow-hidden rounded-[2.5rem] p-4 backdrop-blur">
                  <img
                    src={giftcardsCardImage}
                    alt="Bleu Provence Gift Card Design"
                    // className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </figure>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-brand-cream/80 py-20">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
              Thoughtful gestures
            </p>
            <h2 className="mt-4 font-display text-3xl text-brand-navy md:text-4xl">
              Share Provence-inspired experiences with the people you cherish
            </h2>
            <p className="mt-6 text-base leading-relaxed text-brand-navy/80">
              Each gift card is an invitation to savor refined Provençal
              cuisine, a world-class wine cellar, and warm family hospitality on
              the Gulf Coast.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {highlightCards.map(({ title, description, icon: Icon }) => (
              <Reveal
                key={title}
                className="flex h-full flex-col gap-4 rounded-3xl border border-brand-gold/25 bg-white/70 p-6 text-brand-navy shadow-lg"
              >
                <div className="flex items-center gap-3 text-brand-gold">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/20">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-sm font-semibold uppercase tracking-[0.2em]">
                    {title}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-brand-navy/80">
                  {description}
                </p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-col items-center justify-between gap-6 rounded-3xl bg-brand-cream/90 p-8 text-center text-brand-navy shadow-inner shadow-brand-gold/10 md:flex-row md:text-left">
            <div className="max-w-xl space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/90">
                Visit Bleu Provence
              </p>
              <p className="text-lg font-medium text-brand-navy">
                1234 8th Avenue South, Naples, Florida 34102
              </p>
              <p className="text-sm leading-relaxed text-brand-navy/70">
                Make an evening of it—pair your gift card with a reservation and
                enjoy the ambience of our coastal bistro.
              </p>
            </div>
            <div className="flex items-center gap-4 rounded-full border border-brand-gold/30 bg-white/70 px-6 py-3 text-sm font-semibold text-brand-navy">
              <MapPin className="h-5 w-5 text-brand-gold" aria-hidden="true" />
              Complimentary valet parking available nightly
            </div>
          </Reveal>
        </div>
      </section>
    </PageLayout>
  );
}
