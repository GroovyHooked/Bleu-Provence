import { useMemo } from "preact/hooks";
import { Link } from "react-router-dom";
import {
  CircleParking,
  MapPin,
  Phone,
  SquareArrowOutUpRight,
} from "lucide-react";
import { CONTACT_INFO, RESY_LINK } from "@/constants/contact";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useWhichDevice } from "@/hooks/use-mobile";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { buttonPrimary, buttonSecondary } from "@/constants/buttonStyles";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { FarmingPhilosophy, Ingredients } from "@/components/layout/Farming";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { background } from "@/constants/background";
import farmData from "@/data/farm.json";
import chefBasket from "@/assets/images/farm/chef-basket.jpg";
import chefBasketWepb from "@/assets/images/farm/chef-basket.webp";
import vegetables from "@/assets/images/farm/vegetables.jpg";
import vegetablesWebp from "@/assets/images/farm/vegetables.webp";
import cariotFamily from "@/assets/images/farm/CariotFamily.jpg";
import cariotFamilyWebp from "@/assets/images/farm/CariotFamily.webp";
import cariotFamily480 from "@/assets/images/farm/CariotFamily-480.jpg";
import cariotFamilyWebp480 from "@/assets/images/farm/CariotFamily-480.webp";
import cariotFamily768 from "@/assets/images/farm/CariotFamily-768.jpg";
import cariotFamilyWebp768 from "@/assets/images/farm/CariotFamily-768.webp";
import cariotFamily1024 from "@/assets/images/farm/CariotFamily-1024.jpg";
import cariotFamilyWebp1024 from "@/assets/images/farm/CariotFamily-1024.webp";
import cariotFamily1440 from "@/assets/images/farm/CariotFamily-1440.jpg";
import cariotFamilyWebp1440 from "@/assets/images/farm/CariotFamily-1440.webp";
import cariotFamily1920 from "@/assets/images/farm/CariotFamily-1920.jpg";
import cariotFamilyWebp1920 from "@/assets/images/farm/CariotFamily-1920.webp";
import { useUmami } from "@/hooks/useUmami";

// Type for the background style returned by background()
type BackgroundStyle = React.CSSProperties;

export default function Farm() {
  const deviceType = useWhichDevice();
  const { trackEvent } = useUmami();

  useDocumentHead({
    title: "Our Farm | Bleu Provence | Sustainable Agriculture",
    description:
      "Discover our 10-acre farm in Corkscrew Swamp, where we grow organic produce for Bleu Provence using natural farming methods in harmony with nature.",
    keywords:
      "organic farm, sustainable agriculture, farm-to-table, natural farming, fresh produce, moon cycles, no pesticides",
    canonical: "/farm"
  });

  const backgroundStyle =
    useMemo<BackgroundStyle>(
      () =>
        background(
          !deviceType.isMobile,
          vegetablesWebp,
          vegetables,
          deviceType,
        ),
      [deviceType, vegetablesWebp, vegetables],
    );

  return (
    <>
      <PageLayout>
        {/* Hero Section */}
        <section
          id="farm-hero"
          className="scroll-mt-[75px] relative flex min-h-[100vh] items-center justify-center overflow-hidden pb-8 pt-8 md:pb-0 md:pt-0"
        >
          <div className="absolute inset-0">
            <ImageOptimized
              src={cariotFamilyWebp1024} // Passe la version WebP par défaut (pour la première <source>)
              srcSet={`${cariotFamilyWebp480} 480w, ${cariotFamilyWebp768} 768w, ${cariotFamilyWebp1024} 1024w, ${cariotFamilyWebp1440} 1440w, ${cariotFamilyWebp1920} 1920w, ${cariotFamilyWebp} 2500w`}
              fallbackSrc={cariotFamily1024} // Passe la version JPG par défaut (pour l'<img> de repli)
              srcSetFallback={`${cariotFamily480} 480w, ${cariotFamily768} 768w, ${cariotFamily1024} 1024w, ${cariotFamily1440} 1440w, ${cariotFamily1920} 1920w, ${cariotFamily} 2500w`}
              alt="Our 10-acre farm in Corkscrew Swamp with lush vegetation"
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
              sizes="100vw"
              width={2500}
              height={1667}
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/85 via-brand-navy/70 to-brand-navy/30" />
          </div>
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center text-brand-cream md:px-8">
            <Reveal className="flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-brand-gold/90 md:mb-4 md:mt-[-50px]">
              <p className="font-architects text-base font-semibold">
                Our Sustainable Farm
              </p>
            </Reveal>
            <Reveal as="h1" className="mt-4 text-4xl leading-tight md:text-6xl">
              Where Our Flavors Grow
            </Reveal>
            <Reveal className="mt-6 text-lg text-brand-cream/90 md:text-xl">
              Nestled in the heart of Corkscrew Swamp, our 65-acre farm offers a
              serene retreat where the chef visits to gather inspiration from
              the harvest at his leisure. Each occasional yield subtly
              influences the day's special and our seasonal menus.
            </Reveal>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:bg-gradient-to-t md:from-background/95 md:to-transparent" />
        </section>

        {/* Farm Story Section */}
        <section
          id="our-farm-story"
          className="scroll-mt-[30px] md:scroll-mt-[75px] bg-brand-cream/60 py-20"
        >
          <div className="mx-auto grid max-w-6xl gap-14 px-4 md:grid-cols-2 md:px-8 md:gap-20">
            <Reveal className="space-y-6">
              <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
                Our Farm Story
              </p>
              <h2 className="text-3xl text-brand-navy md:text-4xl">
                From <strong>Soil to Plate</strong> — Where{" "}
                <strong>Every Dish Begins</strong>
              </h2>
              <p className="text-base leading-relaxed text-brand-navy/80">
                Every harvest here tells a story. Every dish tells it again. Our
                65-acre farm in Corkscrew Swamp, where a portion is dedicated to
                cultivation, is more than just a source of ingredients—it's the
                heart of our culinary philosophy. Here, the chef visits the
                fields when he can, letting the season's bounty inspire our
                daily specials and seasonal menus.
              </p>
              <p className="text-base leading-relaxed text-brand-navy/80">
                Depending on the farm’s harvest, papayas may become jam for foie
                gras or citrus sauce for black grouper. Sweet potatoes might
                turn into crisp chips, while berries, mangoes, or passionfruit
                could inspire desserts or tartare. Tomatoes, squash, and peppers
                often anchor our ratatouille, reflecting the chef’s creative use
                of fresh, seasonal ingredients.
              </p>
              <p className="text-base leading-relaxed text-brand-navy/80">
                No chemical products or pesticides are ever used. Everything is
                grown in harmony with nature and the rhythms of the moon—guided
                by respect for the land, not control over it. From this soil,
                our flavors grow—and every dish begins with a walk through the
                fields.
              </p>
            </Reveal>
            <Reveal className="relative">
              <div className="absolute -inset-4 -left-6 -top-8 hidden rounded-[2.5rem] border border-brand-gold/40 md:block" />
              <ImageOptimized
                src={chefBasketWepb}
                fallbackSrc={chefBasket}
                alt="Restaurant chef holding a basket of fresh fruits and vegetables harvested from the restaurant's farm"
                className="relative mt-14 rounded-[2rem] object-cover shadow-2xl md:mt-0 w-full h-full aspect-[3/4]"
                width={1200}
                height={1600}
                loading="lazy"
              />
            </Reveal>
          </div>
        </section>

        {/* Farm Products Section */}
        <section
          id="farm-products"
          className="scroll-mt-[30px] md:scroll-mt-[75px] bg-brand-cream py-20"
        >
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <div className="text-center mb-16">
              <Reveal>
                <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
                  Our Harvest
                </p>
              </Reveal>
              <Reveal>
                <h2 className="mt-4 text-3xl text-brand-navy md:text-4xl">
                  From Our Fields to Your Plate
                </h2>
              </Reveal>
              <Reveal>
                <p className="mt-6 max-w-2xl mx-auto text-base leading-relaxed text-brand-navy/80">
                  Discover some example of seasonal treasures that make their
                  way from our farm to your table, each ingredient carefully
                  selected for its flavor and quality.
                </p>
              </Reveal>
            </div>
            <Ingredients />
          </div>
        </section>

        {/* Farming Philosophy Section */}
        <section
          id="farming-philosophy"
          className="scroll-mt-[75px] relative overflow-hidden bg-brand-navy py-24 md:py-30 lg:py-40 text-brand-cream"
        >
          <div
            className="absolute inset-0 opacity-70"
            style={backgroundStyle}
          />
          <div className="relative mx-auto max-w-6xl px-4 md:px-8">
            <div className="text-center mb-16">
              <Reveal>
                <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-brand-gold/90">
                  Our Farming Philosophy
                </p>
              </Reveal>
              <Reveal>
                <h2 className="mt-4 text-3xl md:text-4xl">
                  Growing in Harmony with Nature
                </h2>
              </Reveal>
            </div>

            <FarmingPhilosophy />

            <Reveal className="mt-16 text-center">
              <div className="inline-block rounded-3xl border border-brand-gold/30 bg-white/10 p-8 backdrop-blur">
                <h3 className="text-2xl font-semibold text-brand-gold mb-4">
                  Taste the Difference
                </h3>
                <p className="text-base leading-relaxed text-brand-cream/80 max-w-2xl mx-auto">
                  When you dine at Bleu Provence, you're not just enjoying a
                  meal—you're experiencing the pure flavors of ingredients grown
                  with care, harvested at their peak, and prepared with the
                  respect they deserve. From our farm to your table, every bite
                  tells the story of our commitment to nature and quality.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Visit Section */}
        <section id="visit-farm" className="bg-brand-cream/70 py-24">
          <div className="mx-auto max-w-5xl px-4 text-center md:px-8">
            <Reveal className="mx-auto flex items-center max-w-2xl flex-col gap-4">
              <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
                Experience Our Farm
              </p>
              <h2 className="text-3xl text-brand-navy md:text-4xl">
                Ready to Taste the Difference?
              </h2>
              <p className="text-base leading-relaxed text-brand-navy/80">
                Visit Bleu Provence and experience dishes crafted from
                ingredients grown on our farm. Each plate tells the story of our
                commitment to sustainable farming and exceptional flavor.
              </p>
            </Reveal>
            <Reveal className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/menu" className={buttonPrimary} onClick={() => trackEvent('farm_click_view_menu')}>
                View Our Menu
              </Link>
              <a
                href={RESY_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('farm_click_book_table')}
                className={cn(
                  buttonSecondary,
                  "text-brand-navy border-brand-gold",
                )}
              >
                Make a Reservation
                <SquareArrowOutUpRight
                  className="h-3 w-3 mt-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
            <Reveal className="mt-12 grid gap-8 text-left sm:grid-cols-3">
              <div className="md:flex md:justify-center">
                <p className="flex items-start gap-2 text-sm text-brand-navy/80">
                  <MapPin className="mt-0.5 h-4 w-4 text-brand-gold" />
                  {CONTACT_INFO.location.address}
                </p>
              </div>
              <div className="md:flex md:justify-center">
                <p className="flex items-start gap-2 text-sm text-brand-navy/80">
                  <CircleParking className="mt-0.5 h-4 w-4 text-brand-gold" />
                  Complimentary Valet Parking
                </p>
              </div>
              <div className="md:flex md:justify-center">
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="flex items-start gap-2 text-sm text-brand-navy/80 hover:text-brand-gold transition-colors"
                >
                  <Phone className="mt-0.5 h-4 w-4 text-brand-gold" />
                  {CONTACT_INFO.phoneFormatted}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
        <BackToTopButton />
      </PageLayout>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Farm",
            name: "Bleu Provence Farm",
            description:
              "65-acre organic farm in Corkscrew Swamp providing fresh produce for Bleu Provence restaurant using sustainable farming methods.",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Corkscrew Swamp",
              addressRegion: "FL",
              addressCountry: "US",
            },
            url: "https://bleuprovencenaples.com/farm",
            telephone: CONTACT_INFO.phoneFormatted,
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Farm Products",
              itemListElement: (farmData.farmProducts ?? []).map((product) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Product",
                  name: product?.name,
                  description: `Organic ${product?.name.toLowerCase()} used in ${product?.uses.join(" and ")}`,
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: "5",
                    bestRating: "5",
                    reviewCount: "100"
                  }
                },
              })),
            },
          }),
        }}
      />
    </>
  );
}
