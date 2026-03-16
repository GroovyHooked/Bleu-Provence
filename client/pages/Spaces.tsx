import { useMemo } from "preact/hooks";
import {
  Calendar,
  Wine,
  Sparkles,
  CheckCircle2,
  Phone,
  Mail,
} from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";
import { SpaceSections } from "@/components/layout/SpaceSections";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useWhichDevice } from "@/hooks/use-mobile";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { buttonPrimary, buttonSecondary } from "@/constants/buttonStyles";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { background } from "@/constants/background";
import spaceData from "@/data/spaces.json";
import mainDiningRoom from "@/assets/images/spaces/main-dining-room.jpg";
import mainDiningRoomWebp from "@/assets/images/spaces/main-dining-room.webp";
import mainDiningRoom480 from "@/assets/images/spaces/main-dining-room-480.jpg";
import mainDiningRoomWebp480 from "@/assets/images/spaces/main-dining-room-480.webp";
import mainDiningRoom768 from "@/assets/images/spaces/main-dining-room-768.jpg";
import mainDiningRoomWebp768 from "@/assets/images/spaces/main-dining-room-768.webp";
import mainDiningRoom1024 from "@/assets/images/spaces/main-dining-room-1024.jpg";
import mainDiningRoomWebp1024 from "@/assets/images/spaces/main-dining-room-1024.webp";
import mainDiningRoom1440 from "@/assets/images/spaces/main-dining-room-1440.jpg";
import mainDiningRoomWebp1440 from "@/assets/images/spaces/main-dining-room-1440.webp";
import mainDiningRoom1920 from "@/assets/images/spaces/main-dining-room-1920.jpg";
import mainDiningRoomWebp1920 from "@/assets/images/spaces/main-dining-room-1920.webp";
import wineCellarImage from "@/assets/images/spaces/wine-room.jpg";
import wineCellarImageWebp from "@/assets/images/spaces/wine-room.webp";
import { useUmami } from "@/hooks/useUmami";
import { spacesSchema } from "@/constants/spaces-schema";

// Type for the background style returned by background()
type BackgroundStyle = React.CSSProperties;
export default function Spaces() {
  const deviceType = useWhichDevice();
  const { trackEvent } = useUmami();

  const jsonLd = useMemo(() => spacesSchema, []);
    

  useDocumentHead({
    title: "Bleu Provence | Private Events & Spaces",
    description:
      "Discover our elegant private spaces at Bleu Provence. Perfect for weddings, corporate events, and special celebrations.",
    canonical: "/spaces",
    jsonLd,
  });

  const backgroundStyle =
    useMemo<BackgroundStyle>(
      () =>
        background(
          !deviceType.isMobile,
          wineCellarImageWebp,
          wineCellarImage,
          deviceType,
        ),
      [deviceType, wineCellarImageWebp, wineCellarImage],
    );

  return (
    <PageLayout>
      {/* Hero Section */}
      <section
        id="spaces-hero"
        className="scroll-mt-[75px] relative flex min-h-[100vh] items-center justify-center overflow-hidden pb-8 pt-8 md:pb-0 md:pt-0"
      >
        <div className="absolute inset-0">
          <ImageOptimized
            src={mainDiningRoomWebp1024} // Passe la version WebP par défaut (pour la première <source>)
            srcSet={`${mainDiningRoomWebp480} 480w, ${mainDiningRoomWebp768} 768w, ${mainDiningRoomWebp1024} 1024w, ${mainDiningRoomWebp1440} 1440w, ${mainDiningRoomWebp1920} 1920w, ${mainDiningRoomWebp} 2500w`}
            fallbackSrc={mainDiningRoom1024} // Passe la version JPG par défaut (pour l'<img> de repli)
            srcSetFallback={`${mainDiningRoom480} 480w, ${mainDiningRoom768} 768w, ${mainDiningRoom1024} 1024w, ${mainDiningRoom1440} 1440w, ${mainDiningRoom1920} 1920w, ${mainDiningRoom} 2500w`}
            alt="Elegant dining spaces at Bleu Provence"
            title="Main Dining Room at Bleu Provence"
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
          <Reveal className="flex items-center gap-3 font-architects text-base font-semibold uppercase tracking-[0.25em] text-brand-gold/90 md:mb-4">
            Private Events & Spaces
          </Reveal>
          <Reveal as="h1" className="mt-4 text-4xl leading-tight md:text-6xl">
            Elegant Spaces for
            <br />
            Memorable Events
          </Reveal>
          <Reveal className="mt-6 text-lg text-brand-cream/90 md:text-xl">
            Discover our three distinct venues, each offering a unique
            atmosphere
            <br />
            perfect for weddings, corporate events, and special celebrations.
          </Reveal>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:bg-gradient-to-t md:from-background/95 md:to-transparent" />
      </section>

      {/* Spaces Section */}
      <section
        id="our-spaces"
        className="scroll-mt-[30px] md:scroll-mt-[75px] bg-brand-cream/60 py-20"
      >
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <Reveal className="text-center">
            <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
              Our Venues
            </p>
            <h2 className="mt-4 text-3xl text-brand-navy md:text-4xl">
              Three Distinct Spaces,
              <br />
              <strong>One Unforgettable Experience</strong>
            </h2>
          </Reveal>

          <SpaceSections />
        </div>
      </section>

      {/* Event Types */}
      <section className="relative bg-brand-navy py-20 text-brand-cream">
        <div className="absolute inset-0 opacity-70" style={backgroundStyle} />
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <Reveal className="text-center">
            <p className="font-architects inline-flex items-center gap-2 text-base font-semibold  uppercase tracking-[0.25em] text-brand-gold/90">
              Perfect For
            </p>
            <h2 className="mt-4 text-3xl md:text-4xl">
              Events of Every Occasion
            </h2>
          </Reveal>
          <Reveal className="mt-12">
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {(spaceData.eventTypes ?? []).map((eventType) => (
                <div
                  key={eventType}
                  className="rounded-3xl border border-white/20 bg-white/5 p-6 text-center backdrop-blur transition duration-300 hover:bg-white/10"
                >
                  <Calendar className="mx-auto h-8 w-8 text-brand-gold" />
                  <h3 className="mt-4 font-semibold">{eventType}</h3>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Services & Information */}
      <section className="bg-brand-cream py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Services */}
            <Reveal className="space-y-8">
              <div>
                <h2 className="text-3xl font-semibold text-brand-navy md:text-4xl">
                  Our Services
                </h2>
                <p className="mt-4 text-lg text-brand-navy/80">
                  Everything you need for a seamless and memorable event
                  experience.
                </p>
              </div>

              {(spaceData.services ?? []).map((service) => (
                <div key={service?.title} className="space-y-4">
                  <h3 className="text-xl font-semibold text-brand-navy">
                    {service?.title}
                  </h3>
                  <div className="space-y-2">
                    {(service?.items ?? []).map((item) => (
                      <div key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-brand-gold flex-shrink-0" />
                        <span className="text-base text-brand-navy/80">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </Reveal>

            {/* Recommendations & Pricing */}
            <Reveal className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-brand-navy">
                  Recommendations
                </h3>
                <p className="text-lg text-brand-navy/80">
                  We will be happy to connect you with our trusted partners:
                </p>
                <div className="grid gap-3">
                  {(spaceData.recommendations ?? []).map((recommendation) => (
                    <div
                      key={recommendation}
                      className="flex items-center gap-3"
                    >
                      <Sparkles className="h-4 w-4 text-brand-gold" />
                      <span className="text-base font-medium text-brand-navy/80">
                        {recommendation}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-brand-navy">
                  Pricing Options
                </h3>
                <div className="space-y-3">
                  {(spaceData.pricingOptions ?? []).map((option) => (
                    <div key={option} className="flex items-center gap-3">
                      <Wine className="h-4 w-4 text-brand-gold" />
                      <span className="text-base font-medium text-brand-navy/80">
                        {option}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl bg-brand-navy/5 p-6">
                  <p className="text-base text-brand-navy/80">
                    <strong>Note:</strong> All options require a minimum food
                    and beverage expenditure, exclusive of 6% tax, with a
                    mandatory gratuity of at least 20%. Pricing is subject to
                    variation based on the event date and guest count.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta-section"
        className="flex flex-col justify-center scroll-mt-[75px] border-b-[0.5px] border-white/20 bg-brand-navy py-20 text-brand-cream h-[500px]"
      >
        <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
          <Reveal>
            <h2 className="text-3xl md:text-4xl">Ready to Plan Your Event?</h2>
          </Reveal>
          <Reveal className="mt-6">
            <p className="text-lg text-brand-cream/80">
              Contact our events team to discuss availability, pricing, and
              custom menus tailored to your special occasion.
            </p>
          </Reveal>
          <Reveal className="mt-8 flex flex-col items-center">
            <a
              href={`tel:${CONTACT_INFO.phoneRaw}`}
              onClick={() => trackEvent('spaces_click_book_table')}
              className={cn(
                buttonPrimary,
                "bg-brand-gold hover:bg-brand-gold/90 mb-2",
              )}
            >
              Contact Events Team
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="mailto:bleuprovencenaple.com"
              onClick={() => trackEvent('spaces_click_inquiry_email')}
              className={cn(
                buttonSecondary,
                "text-brand-gold hover:text-white mt-2",
              )}
            >
              Reach Events Team
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
      <BackToTopButton />
    </PageLayout>
  );
}
