import { useMemo } from "preact/compat";
import {
  ArrowUpRight,
  Check,
  CircleParking,
  Clock,
  Gift,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { buttonPrimary, buttonSecondary } from "@/constants/buttonStyles";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { useIsMobile } from "@/hooks/use-mobile";
import { CONTACT_INFO, RESY_LINK } from "@/constants/contact";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import dataGiftCard from "@/data/giftcard.json";
import giftcardImage from "@/assets/images/giftcard/gift-card.png";
import giftcardImageWebp from "@/assets/images/giftcard/gift-card.webp";
import { useUmami } from "@/hooks/useUmami";
import { giftCardSchema } from "@/schemas/giftcard-schema";

const TOAST_PURCHASE_URL = "https://www.toasttab.com/bleu-provence/giftcards";
const TOAST_BALANCE_URL = "https://www.toasttab.com/bleu-provence/findcard";

const iconMap = {
  Gift: Gift,
  Clock: Clock,
  Sparkles: Sparkles,
};

const HERO_ASSURANCES = [
  { label: "Flexible Value", value: "$5 – $500" },
  { label: "No Expiration", value: "Valid Year-Round" },
  { label: "Two Formats", value: "Digital & Physical" },
] as const;

export default function GiftCard() {
  const { trackEvent } = useUmami();
  const jsonLd = useMemo(() => giftCardSchema, []);

  const isMobile = useIsMobile();

  useDocumentHead({
    title: "Bleu Provence | Gift Card",
    description:
      "Bleu Provence gift card capture the spirit of Provence with flexible digital and physical options for every celebration.",
    canonical: "/giftcard",
    jsonLd,
  });

  const handlePurchaseClick = () => {
    trackEvent("giftcard_click_purchase", {
      path: window.location.pathname,
    });
  };

  const handleBalanceClick = () => {
    trackEvent("giftcard_click_balance_check", {
      path: window.location.pathname,
    });
  };

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      {/* Hero Section — Preserves brand-navy backdrop for transparent header */}
      <section
        id="home"
        className="relative flex min-h-[100vh] items-center overflow-hidden border-b border-brand-gold/25 bg-brand-navy py-28 text-brand-cream md:py-32"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-navy/95 to-brand-navy/85" />
          <div className="absolute -left-32 top-16 h-80 w-80 rounded-full bg-brand-gold/10 blur-3xl" />
          <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-brand-gold/15 blur-3xl" />
        </div>

        <div className="relative mx-auto w-full max-w-6xl px-4 md:px-8 md:pt-8">
          <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            {/* Editorial Copy & Primary Actions */}
            <div className="flex flex-col items-center space-y-7 text-center lg:items-start lg:text-left">
              <Reveal className="flex items-center gap-3 text-sm uppercase tracking-[0.26em] text-brand-gold">
                <span
                  className="hidden h-px w-8 bg-brand-gold/75 xs-sm:block"
                  aria-hidden="true"
                />
                <p className="font-architects text-sm font-semibold md:text-base">
                  The Art of Gifting
                </p>
                <span
                  className="hidden h-px w-8 bg-brand-gold/75 xs-sm:block lg:hidden"
                  aria-hidden="true"
                />
              </Reveal>

              <Reveal
                as="h1"
                className="editorial-heading font-display text-4xl font-normal leading-[1.12] text-balance md:text-5xl lg:text-[3.35rem]"
              >
                Bleu Provence <strong>Gift Card</strong>
              </Reveal>

              <Reveal className="max-w-xl text-lg leading-[1.8] text-brand-cream/85 md:text-[1.15rem]">
                Delight your loved ones with a Bleu Provence Gift Card—an
                invitation to refined Provençal cuisine, an award-winning wine
                cellar, and warm family hospitality in Old Naples.
              </Reveal>

              <Reveal className="flex w-full flex-col items-center gap-3.5 pt-2 sm:w-auto sm:flex-row lg:justify-start">
                <a
                  href={TOAST_PURCHASE_URL}
                  rel="noopener noreferrer"
                  onClick={handlePurchaseClick}
                  className={cn(
                    buttonPrimary,
                    "w-full justify-center text-center sm:w-auto",
                  )}
                >
                  Purchase Digital Gift Card
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={TOAST_BALANCE_URL}
                  rel="noopener noreferrer"
                  onClick={handleBalanceClick}
                  className={cn(
                    buttonSecondary,
                    "w-full justify-center text-center sm:w-auto",
                  )}
                >
                  Check Balance / Add Funds
                </a>
              </Reveal>

              <Reveal className="w-full max-w-xl border-t border-brand-gold/20 pt-7">
                <dl className="grid grid-cols-3 gap-4 text-center lg:text-left">
                  {HERO_ASSURANCES.map(({ label, value }) => (
                    <div key={label} className="space-y-1">
                      <dt className="text-[11px] font-medium uppercase tracking-[0.2em] text-brand-gold/85">
                        {label}
                      </dt>
                      <dd className="font-display text-sm text-brand-cream/95 sm:text-base">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            {/* Framed Gift Card Showcase */}
            <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div
                className="absolute -inset-3 -right-4 -top-4 hidden rounded-[2rem] border border-brand-gold/30 sm:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-gold/25 bg-gradient-to-b from-white/[0.09] via-white/[0.03] to-brand-navy/40 p-7 backdrop-blur-sm shadow-[0_28px_70px_-20px_rgba(0,0,0,0.55)] sm:p-10">
                <div
                  className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold/20 blur-3xl"
                  aria-hidden="true"
                />
                <figure className="relative flex flex-col items-center">
                  <ImageOptimized
                    src={giftcardImageWebp}
                    fallbackSrc={giftcardImage}
                    alt="Bleu Provence Gift Card"
                    title="Bleu Provence Gift Card"
                    className="h-auto w-full max-w-[360px] object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-out hover:-translate-y-1.5 hover:scale-[1.015]"
                    width={1200}
                    height={800}
                    loading={isMobile ? "lazy" : "eager"}
                    fetchPriority={isMobile ? "auto" : "high"}
                  />
                  <figcaption className="mt-6 border-t border-brand-gold/20 pt-4 text-center text-xs uppercase tracking-[0.18em] text-brand-cream/70">
                    Instant email delivery or signature physical sleeve
                  </figcaption>
                </figure>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Two Ways to Gift Section */}
      <section className="bg-brand-cream/80 py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
              <span className="h-px w-8 bg-brand-gold/80" aria-hidden="true" />
              Choose Your Format
              <span className="h-px w-8 bg-brand-gold/80" aria-hidden="true" />
            </p>
            <h2 className="editorial-heading mt-4 font-display text-3xl font-normal leading-[1.18] text-brand-navy md:text-[2.5rem]">
              Digital Ease or <strong>Tangible Presentation</strong>
            </h2>
            <p className="mt-4 text-[17px] leading-[1.8] text-brand-navy/80">
              Whether sent across the miles in moments or handed over in our
              signature sleeve, every Bleu Provence Gift Card is crafted for
              effortless enjoyment.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {(dataGiftCard.options ?? []).map((option) => {
              const isDigital = option.id === "digital";
              return (
                <Reveal
                  key={option.id}
                  className="flex h-full flex-col justify-between rounded-2xl border border-brand-gold/25 bg-white/85 p-8 text-brand-navy shadow-editorial transition-all duration-300 hover:border-brand-gold/55 hover:shadow-editorial-hover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-brand-gold/20 pb-5">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-gold/10 text-bleuProvence-goldAccessible">
                          {isDigital ? (
                            <Sparkles className="h-5 w-5" aria-hidden="true" />
                          ) : (
                            <Gift className="h-5 w-5" aria-hidden="true" />
                          )}
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bleuProvence-goldAccessible">
                            {option.badge}
                          </p>
                          <h3 className="mt-0.5 font-display text-2xl font-normal text-brand-navy">
                            {option.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="mt-5 text-[15.5px] leading-[1.78] text-brand-navy/80">
                      {option.description}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {(option.highlights ?? []).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[15px] leading-relaxed text-brand-navy/85"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-brand-gold"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-brand-gold/20 pt-6">
                    {isDigital ? (
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={TOAST_PURCHASE_URL}
                          rel="noopener noreferrer"
                          onClick={handlePurchaseClick}
                          className={cn(buttonPrimary, "w-full sm:w-auto")}
                        >
                          Purchase Online
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <a
                          href={TOAST_BALANCE_URL}
                          rel="noopener noreferrer"
                          onClick={handleBalanceClick}
                          className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-brand-navy/80 underline decoration-brand-gold/60 underline-offset-4 transition-colors hover:text-bleuProvence-goldAccessible"
                        >
                          Check balance
                        </a>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bleuProvence-subtitle">
                          Order by Phone or Email
                        </p>
                        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
                          <a
                            href={`tel:${CONTACT_INFO.phoneRaw}`}
                            className="inline-flex items-center gap-2 text-[15px] font-medium text-brand-navy transition-colors hover:text-bleuProvence-goldAccessible"
                          >
                            <Phone
                              className="h-4 w-4 shrink-0 text-brand-gold"
                              aria-hidden="true"
                            />
                            {CONTACT_INFO.phoneFormatted}
                          </a>
                          <a
                            href={`mailto:${CONTACT_INFO.email}`}
                            className="inline-flex items-center gap-2 text-[14.5px] font-medium text-brand-navy transition-colors hover:text-bleuProvence-goldAccessible"
                          >
                            <Mail
                              className="h-4 w-4 shrink-0 text-brand-gold"
                              aria-hidden="true"
                            />
                            <span className="break-all">
                              {CONTACT_INFO.email}
                            </span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Thoughtful Gestures Section */}
      <section className="border-t border-brand-gold/20 bg-brand-cream py-20 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
              <span className="h-px w-8 bg-brand-gold/80" aria-hidden="true" />
              Thoughtful Gestures
              <span className="h-px w-8 bg-brand-gold/80" aria-hidden="true" />
            </p>
            <h2 className="editorial-heading mt-4 font-display text-3xl font-normal leading-[1.18] text-brand-navy md:text-[2.5rem]">
              Share <strong>Provence-inspired</strong> experiences with the
              people you cherish
            </h2>
            <p className="mt-5 text-[17px] leading-[1.8] text-brand-navy/80">
              Each gift card is an invitation to savor refined Provençal
              cuisine, a world-class wine cellar, and warm family hospitality on
              the Gulf Coast.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {(dataGiftCard.highlightCard ?? []).map(
              ({ title, description, icon }, index) => {
                const IconComponent =
                  iconMap[icon as keyof typeof iconMap] || Sparkles;
                return (
                  <Reveal
                    key={title}
                    className="flex h-full flex-col gap-5 rounded-2xl border border-brand-gold/25 bg-white/85 p-7 text-brand-navy shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold/55 hover:shadow-editorial-hover"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-gold/10 text-bleuProvence-goldAccessible">
                        <IconComponent className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        className="font-display text-sm tracking-[0.15em] text-brand-gold/75"
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <div className="space-y-2.5">
                      <h3 className="font-display text-xl font-normal text-brand-navy">
                        {title}
                      </h3>
                      <p className="text-[15px] leading-[1.75] text-brand-navy/80">
                        {description}
                      </p>
                    </div>
                  </Reveal>
                );
              },
            )}
          </div>

          {/* Visit & Reservation Banner */}
          <Reveal className="mt-14 rounded-3xl border border-brand-gold/30 bg-white/85 p-8 text-brand-navy shadow-editorial md:p-11">
            <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
              <div className="max-w-xl space-y-3">
                <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
                  <span
                    className="hidden h-px w-6 bg-brand-gold/80 md:block"
                    aria-hidden="true"
                  />
                  Visit Bleu Provence
                </p>
                <h3 className="font-display text-2xl font-normal text-brand-navy md:text-3xl">
                  Pair Your Gift With an Evening in Old Naples
                </h3>
                <p className="text-[15.5px] leading-[1.78] text-brand-navy/80">
                  Make an evening of it—pair your gift card with a reservation
                  and enjoy the ambience of our coastal bistro in Crayton Cove.
                </p>
                <div className="flex flex-col items-center gap-2.5 pt-2 text-sm text-brand-navy/80 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6 md:justify-start">
                  <a
                    href={CONTACT_INFO.location.mapLink}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-brand-navy transition-colors hover:text-bleuProvence-goldAccessible"
                  >
                    <MapPin
                      className="h-4 w-4 shrink-0 text-brand-gold"
                      aria-hidden="true"
                    />
                    {CONTACT_INFO.location.address}
                  </a>
                  <span className="inline-flex items-center gap-2 text-brand-navy/75">
                    <CircleParking
                      className="h-4 w-4 shrink-0 text-brand-gold"
                      aria-hidden="true"
                    />
                    Complimentary valet parking available
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-center gap-3 sm:flex-row md:flex-col">
                <a
                  href={RESY_LINK}
                  rel="noopener noreferrer"
                  className={cn(
                    buttonSecondary,
                    "w-full min-w-[190px] justify-center border-brand-navy/80 text-brand-navy hover:border-brand-navy hover:bg-brand-navy hover:text-brand-cream sm:w-auto",
                  )}
                >
                  Book a Table
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <BackToTopButton />
    </PageLayout>
  );
}
