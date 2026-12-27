import { useMemo } from "preact/hooks";
import { Link } from "react-router-dom";
import {
  Award,
  CircleParking,
  ExternalLink,
  GlassWater,
  MapPin,
  Phone,
  Sparkles,
  Wine as WineIcon,
} from "lucide-react";
import {
  CONTACT_INFO,
  RESY_LINK,
  WINE_LIST_LINK,
} from "@/constants/contact";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useWhichDevice } from "@/hooks/use-mobile";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { PAGE_SEO } from "@/constants/seo";
import { buttonPrimary, buttonSecondary } from "@/constants/buttonStyles";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { background } from "@/constants/background";
import { useUmami } from "@/hooks/useUmami";
import { wineSchema } from "@/schemas/wine-schema";

import wineRoom from "@/assets/images/spaces/wine-room.jpg";
import wineRoomWebp from "@/assets/images/spaces/wine-room.webp";
import wineRoom480 from "@/assets/images/spaces/wine-room-480.jpg";
import wineRoomWebp480 from "@/assets/images/spaces/wine-room-480.webp";
import wineRoom768 from "@/assets/images/spaces/wine-room-768.jpg";
import wineRoomWebp768 from "@/assets/images/spaces/wine-room-768.webp";
import wineRoom1024 from "@/assets/images/spaces/wine-room-1024.jpg";
import wineRoomWebp1024 from "@/assets/images/spaces/wine-room-1024.webp";
import wineRoom1440 from "@/assets/images/spaces/wine-room-1440.jpg";
import wineRoomWebp1440 from "@/assets/images/spaces/wine-room-1440.webp";
import wineRoom1920 from "@/assets/images/spaces/wine-room-1920.jpg";
import wineRoomWebp1920 from "@/assets/images/spaces/wine-room-1920.webp";

import clementCellar from "@/assets/images/blog/clement-cariot-wine-cellar.jpg";
import clementCellarWebp from "@/assets/images/blog/clement-cariot-wine-cellar.webp";
import wineCellarBg from "@/assets/images/spaces/wine-cellar.jpg";
import wineCellarBgWebp from "@/assets/images/spaces/wine-cellar.webp";
import jacquesCellar from "@/assets/images/home/Jacques.jpg";
import jacquesCellarWebp from "@/assets/images/home/Jacques.webp";

type BackgroundStyle = React.CSSProperties;

const CELLAR_REGIONS = [
  {
    title: "Provence & Southern Rhône",
    description:
      "Sun-washed Bandol reds, coastal Cassis whites, and structured Châteauneuf-du-Pape from organic family domaines.",
  },
  {
    title: "Burgundy & Bordeaux",
    description:
      "Vertical selections of Premier and Grand Cru Burgundies alongside cellared Left and Right Bank Bordeaux vintages.",
  },
  {
    title: "Champagne & Grower Cuvées",
    description:
      "Prestige maisons and small-estate récoltant-manipulant Champagnes chosen for finesse and chalk-driven minerality.",
  },
  {
    title: "Bespoke Sommelier Pairings",
    description:
      "Thoughtful guidance tailored to Chef Gaspard Toulouppe's seasonal Provençal menu, from classic pairings to rare discoveries.",
  },
] as const;

export default function Wine() {
  const deviceType = useWhichDevice();
  const { trackEvent } = useUmami();
  const jsonLd = useMemo(() => wineSchema, []);

  useDocumentHead({
    ...PAGE_SEO.wine,
    jsonLd,
  });

  const backgroundStyle = useMemo<BackgroundStyle>(
    () =>
      background(
        !deviceType.isMobile,
        wineCellarBgWebp,
        wineCellarBg,
        deviceType,
      ),
    [deviceType],
  );

  return (
    <PageLayout>
      {/* Hero Section */}
      <section
        id="wine-hero"
        className="scroll-mt-[75px] relative flex min-h-[100vh] items-center justify-center overflow-hidden pb-8 pt-8 md:pb-0 md:pt-0"
      >
        <div className="absolute inset-0">
          <ImageOptimized
            src={wineRoomWebp1024}
            srcSet={`${wineRoomWebp480} 480w, ${wineRoomWebp768} 768w, ${wineRoomWebp1024} 1024w, ${wineRoomWebp1440} 1440w, ${wineRoomWebp1920} 1920w, ${wineRoomWebp} 2500w`}
            fallbackSrc={wineRoom1024}
            srcSetFallback={`${wineRoom480} 480w, ${wineRoom768} 768w, ${wineRoom1024} 1024w, ${wineRoom1440} 1440w, ${wineRoom1920} 1920w, ${wineRoom} 2500w`}
            alt="The Wine Cellar at Bleu Provence in Old Naples lined with rare French vintages"
            title="Bleu Provence Wine Cellar in Naples, FL"
            className="h-full w-full object-cover"
            loading="eager"
            decoding="async"
            sizes="100vw"
            width={2500}
            height={1667}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/85 via-brand-navy/68 to-brand-navy/80" />
        </div>
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-4 text-center text-brand-cream md:px-8">
          <Breadcrumb
            tone="dark"
            className="mb-4 flex justify-center"
            items={[{ label: "Home", to: "/" }, { label: "Wine Cellar" }]}
          />
          <Reveal className="flex items-center gap-3 text-sm uppercase tracking-[0.26em] text-brand-gold md:mb-4">
            <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/75" aria-hidden="true" />
            <p className="font-architects text-sm md:text-base font-semibold">
              Wine Spectator Grand Award Cellar
            </p>
            <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/75" aria-hidden="true" />
          </Reveal>
          <Reveal
            as="h1"
            className="mt-4 text-4xl font-normal leading-[1.15] text-balance md:text-[3.5rem]"
          >
            A Wine Cellar Rooted in Terroir &amp; Tradition in Naples, FL
          </Reveal>
          <Reveal className="mt-6 max-w-2xl text-lg leading-[1.75] text-brand-cream/85 md:text-xl">
            Curated by the Cariot family since 1999 in the heart of Old Naples,
            our cellar brings together more than 3,000 references devoted to
            artisan winemakers, organic Provençal estates, and cellar-worthy
            vintages from the world's most storied regions.
          </Reveal>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/35 to-transparent" />
      </section>

      {/* Section 1: The Wine Spectator Grand Award Legacy */}
      <section
        id="grand-award-legacy"
        className="scroll-mt-[30px] md:scroll-mt-[75px] bg-brand-cream/60 py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 md:grid-cols-2 md:gap-20 md:px-8">
          <Reveal className="space-y-6">
            <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
              Over Two Decades of Distinction
            </p>
            <h2 className="text-3xl text-brand-navy md:text-4xl">
              The Wine Spectator Grand Award Legacy
            </h2>
            <p className="text-lg leading-relaxed text-brand-navy/80">
              For more than twenty years, Bleu Provence has been recognized
              among the foremost wine destinations in the country, earning{" "}
              <strong className="text-brand-navy">
                11 consecutive Wine Spectator Grand Awards
              </strong>{" "}
              following a decade of Best of Award of Excellence honors. Every
              bottle in our cellar reflects a quiet, enduring commitment to
              provenance and <em>savoir-faire</em>.
            </p>
            <p className="text-lg leading-relaxed text-brand-navy/80">
              Assembled personally by the Cariot family through decades of
              relationships with vignerons across France, the collection
              champions small, family-run estates and organic Provençal
              domaine bottlings alongside coveted library vintages rarely seen
              in Southwest Florida.
            </p>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-gold/30 bg-white/75 p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <Award
                    className="h-7 w-7 shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-2xl font-semibold text-brand-navy">
                      11 Consecutive
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-brand-navy/70">
                      Grand Awards
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-brand-gold/30 bg-white/75 p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <WineIcon
                    className="h-7 w-7 shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-2xl font-semibold text-brand-navy">
                      20+ Years
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-brand-navy/70">
                      Wine Honors Since 2005
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal className="relative">
            <div className="absolute -inset-3 -left-4 -top-4 hidden rounded-[1.4rem] border border-brand-gold/35 md:block" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl shadow-editorial">
              <ImageOptimized
                src={clementCellarWebp}
                fallbackSrc={clementCellar}
                alt="Clément Cariot inspecting bottles in the Bleu Provence wine cellar"
                title="Clément Cariot in the Bleu Provence Wine Cellar"
                className="w-full object-cover aspect-[3/4] transition-transform duration-700 ease-out hover:scale-[1.02]"
                width={1200}
                height={1600}
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2: 3,000+ References & Sommelier Pairings */}
      <section
        id="cellar-and-pairings"
        className="scroll-mt-[75px] relative overflow-hidden bg-brand-navy py-24 text-brand-cream md:py-32"
      >
        <div className="absolute inset-0 opacity-25" style={backgroundStyle} />
        <div className="relative mx-auto max-w-6xl px-4 md:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <Reveal>
              <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-brand-gold/90">
                Curated Terroir &amp; Craft
              </p>
            </Reveal>
            <Reveal>
              <h2 className="mt-4 text-3xl md:text-4xl">
                3,000+ References &amp; Sommelier Pairings
              </h2>
            </Reveal>
            <Reveal>
              <p className="mt-6 text-lg leading-relaxed text-brand-cream/85">
                Spanning sun-drenched Bandol and Châteauneuf-du-Pape to storied
                estates of Burgundy, Bordeaux, and Champagne, our cellar is
                designed to reward both seasoned collectors and curious diners.
                Each evening, our sommeliers guide guests toward pairings that
                illuminate Chef Gaspard Toulouppe's seasonal Provençal cuisine,
                honoring the subtle dialogue between dish, vintage, and{" "}
                <em>terroir</em>.
              </p>
            </Reveal>
          </div>

          <Reveal className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CELLAR_REGIONS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-brand-gold/20 bg-white/[0.05] p-6 backdrop-blur-sm transition-all duration-300 hover:border-brand-gold/45 hover:bg-white/[0.09]"
              >
                <Sparkles
                  className="h-5 w-5 text-brand-gold"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-xl font-medium text-brand-cream">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-cream/80">
                  {item.description}
                </p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-14 text-center">
            <div className="mx-auto inline-block max-w-3xl rounded-3xl border border-brand-gold/30 bg-white/10 p-8 backdrop-blur">
              <GlassWater
                className="mx-auto h-7 w-7 text-brand-gold"
                aria-hidden="true"
              />
              <h3 className="mt-3 font-display text-2xl font-semibold text-brand-gold">
                From Our Cellar to Your Table
              </h3>
              <p className="mt-3 text-base leading-relaxed text-brand-cream/85">
                Whether you are seeking an approachable organic Côtes de
                Provence rosé or a mature Grand Cru to mark an occasion, our
                wine team welcomes the conversation. Guests may also acquire
                bottles to enjoy at home through our adjacent retail boutique,{" "}
                <strong className="text-brand-cream">
                  Bleu Provence Fine Wines
                </strong>
                .
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3: Private Wine Tastings & Cellar Dining in Old Naples */}
      <section
        id="private-cellar-tastings"
        className="scroll-mt-[30px] md:scroll-mt-[75px] bg-brand-cream py-20"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 md:grid-cols-2 md:gap-20 md:px-8">
          <Reveal className="relative order-2 md:order-1">
            <div className="absolute -inset-3 -left-4 -top-4 hidden rounded-[1.4rem] border border-brand-gold/35 md:block" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-2xl shadow-editorial">
              <ImageOptimized
                src={jacquesCellarWebp}
                fallbackSrc={jacquesCellar}
                alt="Jacques Cariot presenting curated French bottles in the Bleu Provence Wine Cellar"
                title="Private Wine Tastings at Bleu Provence"
                className="w-full object-cover aspect-[3/4] transition-transform duration-700 ease-out hover:scale-[1.02]"
                width={1200}
                height={1600}
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal className="space-y-6 order-1 md:order-2">
            <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
              Intimate Gatherings
            </p>
            <h2 className="text-3xl text-brand-navy md:text-4xl">
              Private Wine Tastings &amp; Cellar Dining in Old Naples
            </h2>
            <p className="text-lg leading-relaxed text-brand-navy/80">
              Surrounded by floor-to-ceiling racks of rare French bottles, our
              private Wine Cellar in Crayton Cove offers an unhurried setting
              for guided wine tastings, collector dinners, and intimate
              celebrations in Old Naples.
            </p>
            <p className="text-lg leading-relaxed text-brand-navy/80">
              Our sommeliers and kitchen work hand in hand to compose bespoke
              tasting flights and multi-course Provençal menus tailored to your
              guests—whether hosting a private evening with friends, a
              milestone anniversary, or an executive gathering.
            </p>
            <div className="pt-2">
              <Link
                to="/spaces"
                onClick={() => trackEvent("wine_click_private_events")}
                className={cn(
                  buttonSecondary,
                  "border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-brand-cream",
                )}
              >
                Inquire About Private Cellar Events
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing CTAs & Visit Details */}
      <section id="explore-cellar" className="bg-brand-cream/70 py-24">
        <div className="mx-auto max-w-5xl px-4 text-center md:px-8">
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-4">
            <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
              Explore the Collection
            </p>
            <h2 className="text-3xl text-brand-navy md:text-4xl">
              Begin Your Evening in the Cellar
            </h2>
            <p className="text-lg leading-relaxed text-brand-navy/80">
              Browse our complete cellar list, order hand-selected bottles from
              Bleu Provence Fine Wines, or reserve your table in Old Naples.
            </p>
          </Reveal>
          <Reveal className="mt-8 flex flex-col flex-wrap items-center justify-center gap-4 sm:flex-row">
            <a
              href={WINE_LIST_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("wine_click_full_wine_list")}
              className={buttonPrimary}
            >
              Full Wine List
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="https://www.bleuprovencefinewines.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("wine_click_shop_online")}
              className={cn(
                buttonSecondary,
                "border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-brand-cream",
              )}
            >
              Shop Fine Wines Online
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={RESY_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("wine_click_book_table")}
              className={cn(
                buttonSecondary,
                "border-brand-gold bg-brand-navy text-brand-cream hover:bg-brand-navy/90 hover:text-brand-gold",
              )}
            >
              Book a Table
            </a>
          </Reveal>
          <Reveal className="mt-12 grid gap-8 text-left sm:grid-cols-3">
            <div className="md:flex md:justify-center">
              <p className="flex items-start gap-2 text-base text-brand-navy/80">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold"
                  aria-hidden="true"
                />
                {CONTACT_INFO.location.address}
              </p>
            </div>
            <div className="md:flex md:justify-center">
              <p className="flex items-start gap-2 text-base text-brand-navy/80">
                <CircleParking
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold"
                  aria-hidden="true"
                />
                Complimentary Valet Parking
              </p>
            </div>
            <div className="md:flex md:justify-center">
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-start gap-2 text-base text-brand-navy/80 transition-colors hover:text-brand-gold"
              >
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold"
                  aria-hidden="true"
                />
                {CONTACT_INFO.phoneFormatted}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <BackToTopButton />
    </PageLayout>
  );
}
