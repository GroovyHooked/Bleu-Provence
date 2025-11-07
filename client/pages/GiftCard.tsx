import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { buttonPrimary, buttonSecondary } from "@/constants/buttonStyles";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Clock,
  Gift,
  MapPin,
  Sparkles,
  SquareArrowOutUpRight,
} from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";
import giftcardPaperImage from "/client/assets/images/gift-cards-paper.png";
import giftcardPaperImageWebp from "/client/assets/images/gift-cards-paper.webp";
import giftcardImage from "/client/assets/images/gift-cards-card.png";
import giftcardImageWebp from "/client/assets/images/gift-cards-card.webp";
import dataGiftCard from "@/data/giftcard.json";
import { BackToTopButton } from "@/components/ui/BackToTopButton";

// Mappage des chaînes d'icônes aux composants
const iconMap = {
  Gift: Gift,
  Clock: Clock,
  Sparkles: Sparkles,
};

export default function GiftCard() {

  const isMobile = useIsMobile();

  useDocumentHead({
    title: "Bleu Provence | Gift Card",
    description:
      "Bleu Provence gift card capture the spirit of Provence with flexible digital and physical options for every celebration.",
    keywords:
      "Bleu Provence gift card, digital gift card, physical gift card, Naples dining gift, French bistro gift",
  });

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      <section
        id="home"
        className="relative overflow-hidden min-h-[100vh] bg-brand-navy text-brand-cream flex items-center py-28"
      >
        <div className="absolute inset-0 opacity-[0.35]" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-navy/95 to-brand-navy/70" />
          <div className="absolute -left-32 top-12 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-brand-gold/15 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 md:px-8 md:pt-10">
          <div className="grid gap-16 md:grid-cols-[1.05fr_0.95fr] md:items-center">
            <div className="space-y-8 flex flex-col items-center md:items-start">
              {/* <Reveal className="inline-flex gap-2 rounded-full border border-brand-gold/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.3em] uppercase text-brand-gold/90 w-[230px]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Bleu Provence
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </Reveal> */}
              <Reveal as="h1" className="font-display text-4xl md:text-5xl">
                Gift Card
              </Reveal>
              <Reveal className="text-lg leading-relaxed text-brand-cream/90 md:text-xl">
                Delight your loved ones with a Bleu Provence Gift Card—the
                perfect gift for any occasion, any time of year!
              </Reveal>
              <div className="grid gap-4 md:grid-cols-2">
                {(dataGiftCard.bulletPoints ?? []).map((point) => (
                  <Reveal
                    key={point}
                    className="flex items-start gap-4 rounded-2xl bg-white/10 px-5 py-4 backdrop-blur shadow-lg shadow-black/5"
                  >
                    <div className="mt-1 flex h-7 w-7 items-center justify-center rounded-full bg-brand-gold/20 text-brand-gold md:hidden md-lg:flex">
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
                to us at{" "}
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="text-header hover:text-brand-gold"
                >
                  {CONTACT_INFO.phoneFormatted}
                </a>{" "}
                or via{" "}
                <a
                  href="mailto:bleuprovencenaples@hotmail.com"
                  className="text-header hover:text-brand-gold"
                >
                  {CONTACT_INFO.email}
                </a>{" "}
                for Physical Gift Card.
              </Reveal>
            </div>
            <Reveal className="relative">
              <div
                className="absolute -inset-6 rounded-[2.75rem]"
                aria-hidden="true"
              />
              <div className="grid gap-6">
                <figure className="relative overflow-hidden rounded-[2.5rem] order-2 md:order-1">
                  <ImageOptimized
                    src={giftcardPaperImageWebp}
                    fallbackSrc={giftcardPaperImage}
                    alt="Bleu Provence Gift Card"
                    className="h-full w-full object-cover"
                    loading={isMobile ? "lazy" : "eager"}
                    fetchPriority={isMobile ? "auto" : "high"}
                    isLCP={window.location.pathname === "/giftcard"}
                  />
                </figure>
                <Reveal className="flex flex-col items-center justify-center gap-3 sm:flex-row md:flex-col order-1 md:order-2">
                  <a
                    href="https://www.toasttab.com/bleu-provence/giftcards"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonPrimary,
                      "w-full justify-center sm:w-auto text-center",
                    )}
                  >
                    Purchase Digital Gift Card Now
                    <SquareArrowOutUpRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="https://www.toasttab.com/bleu-provence/findcard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonSecondary,
                      "w-full justify-center sm:w-auto text-center",
                    )}
                  >
                    Check Balance / Add Funds
                    <SquareArrowOutUpRight
                      className="h-4 w-4"
                      aria-hidden="true"
                    />
                  </a>
                </Reveal>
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
            {(dataGiftCard.highlightCard ?? []).map(
              ({ title, description, icon }) => {
                const IconComponent =
                  iconMap[icon as keyof typeof iconMap] || Sparkles;
                return (
                  <Reveal
                    key={title}
                    className="flex h-full flex-col gap-4 rounded-3xl border border-brand-gold/25 bg-white/70 p-6 text-brand-navy shadow-lg"
                  >
                    <div className="flex items-center gap-3 text-brand-gold">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gold/20">
                        <IconComponent className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-semibold uppercase tracking-[0.2em]">
                        {title}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-brand-navy/80">
                      {description}
                    </p>
                  </Reveal>
                );
              },
            )}
          </div>
          <Reveal className="mt-10 flex flex-col items-center justify-between gap-6 rounded-3xl bg-brand-cream/90 p-8 text-center text-brand-navy shadow-inner shadow-brand-gold/10 md:flex-row md:text-left">
            <div className="max-w-xl space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/90">
                Visit Bleu Provence
              </p>
              <p className="text-lg font-medium text-brand-navy">
                {CONTACT_INFO.location.address}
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
      <BackToTopButton />
    </PageLayout>
  );
}
