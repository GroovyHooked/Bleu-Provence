import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  CircleParking,
  Clock,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Wine,
  SquareArrowOutUpRight,
} from "lucide-react";
import { CONTACT_INFO, RESY_LINK, WINE_LIST_LINK } from "@/constants/contact";
import { businessSchema, PHILOSOPHY_VALUES } from "@/constants/index";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import {
  buttonPrimary,
  buttonSecondary,
  buttonBase,
} from "@/constants/buttonStyles";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { background } from "@/constants/background";
import jacquesAndWineImage from "../assets/images/Jacques.jpg";
import jacquesAndWineImageWebp from "../assets/images/Jacques.webp";
import heroImage from "../assets/images/Bouillabaisse.jpg";
import heroImageWebp from "../assets/images/Bouillabaisse.webp";
import heroImageMobile from "../assets/images/Bouillabaisse-mobile.jpg";
import heroImageWebpMobile from "../assets/images/Bouillabaisse-mobile.webp";
import table from "../assets/images/table.jpg";
import tableWebp from "../assets/images/table.webp";
import escargotImage from "../assets/images/Escargot-small.jpg";
import escargotImageWebp from "../assets/images/Escargot-small.webp";
import cake from "../assets/images/cake-desktop.jpg";
import cakeWebp from "../assets/images/cake-desktop.webp";
import logoImage from "../assets/images/logo_bleu_provence.png";
import logoImageWebp from "../assets/images/logo_bleu_provence.webp";
import familyImage from "../assets/images/Kevin_Clement-small.jpg";
import familyImageWebp from "../assets/images/Kevin_Clement-small.webp";

export default function Index() {
  const isMobile = useIsMobile();

  const localBusinessSchema = useMemo(() => businessSchema, [heroImage]);

  useDocumentHead({
    title:
      "Bleu Provence | French Restaurant Naples FL | Family-Owned Since 1999",
    description:
      "Experience authentic French cuisine at Bleu Provence in Naples, Florida. Family-owned since 1999, featuring Provence specialties, farm-to-table dishes, and 3,000+ wine selections.",
    keywords:
      "French restaurant Naples, Bleu Provence, French cuisine Florida, Provence restaurant, farm-to-table Naples, wine cellar, family restaurant, fine dining Naples",
  });

  const backgroundStyle = useMemo(
    () =>
      background(true, jacquesAndWineImageWebp, jacquesAndWineImage, isMobile),
    [isMobile, jacquesAndWineImageWebp, jacquesAndWineImage],
  );
  console.log({ isMobile });

  return (
    <>
      <PageLayout>
        <section
          id="home"
          className="scroll-mt-[75px] relative flex min-h-[95vh] items-center justify-center overflow-hidden pb-8 pt-8 md:pb-0 md:pt-0"
        >
          <div className="absolute inset-0">
            <ImageOptimized
              src={isMobile ? heroImageWebpMobile : heroImageWebp}
              fallbackSrc={isMobile ? heroImageMobile : heroImage}
              alt="Elegant dining room at Bleu Provence with warm lighting"
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
              sizes="100vw"
              fetchPriority="high"
              isLCP={window.location.pathname === "/"}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/85 via-brand-navy/70 to-brand-navy/30" />
          </div>
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center text-brand-cream md:px-8 mt-[-100px]">
            <Reveal className="">
              <ImageOptimized
                src={logoImageWebp}
                fallbackSrc={logoImage}
                alt="Bleu Provence Logo"
                className="w-full max-w-[600px] h-auto rounded-2xl object-cover mr-10"
                loading="eager"
                fetchPriority="high"
                isLCP={window.location.pathname === "/"}
              />
            </Reveal>
            <Reveal className="mb-4">
              <h1 className="text-2xl tracking-[0.1em]">
                Authentic French Restaurant in Naples, FL
              </h1>
            </Reveal>
            <Reveal className="flex items-center gap-4 text-sm uppercase tracking-[0.3em] md:mb-4 text-brand-gold">
              <Sparkles />
              <p className="text-sm uppercase tracking-[0.3em]">
                Cariot Family · Since 1999
              </p>
              <Sparkles />
            </Reveal>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:bg-gradient-to-t md:from-background/95 md:to-transparent" />
        </section>

        <section id="CTA" className="bg-brand-cream/60 ">
          {/* <!-- Après la hero --> */}
          <div className="backdrop-blur-sm py-6 border-t border-b border-amber-100">
            <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
              <a
                href="/reserve"
                className={cn(
                  buttonBase,
                  "gap-1 bg-brand-gold text-brand-navy shadow-lg shadow-brand-gold/30 hover:-translate-y-0.5 hover:text-white",
                )}
              >
                Buy a gift card
                <SquareArrowOutUpRight
                  className="h-3 w-3 mt-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://www.bleuprovencefinewines.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonBase,
                  "gap-2 border border-brand-gold text-brand-navy hover:bg-brand-gold/10",
                )}
              >
                Shop Wine Online
                <SquareArrowOutUpRight
                  className="h-3 w-3 mt-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>

        <section
          id="our-story"
          className="scroll-mt-[30px] md:scroll-mt-[75px] bg-brand-cream/60 pb-20 md:py-10"
        >
          <div className="mx-auto grid max-w-6xl gap-14 px-4 md:grid-cols-2 md:px-8 md:gap-20">
            <Reveal className="space-y-6">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
                Our Story
              </p>
              <h2 className="text-3xl text-brand-navy md:text-4xl">
                A <strong>French</strong> restaurant rooted in
                <strong> authenticity</strong> and <strong>hospitality</strong>
              </h2>
              <p className="text-base leading-relaxed text-brand-navy/80">
                Since <span className="text-primary">1999</span>,
                <span className="text-primary"> Bleu Provence</span> has been a
                <span className="text-header">
                  {" "}
                  family-owned Naples institution
                </span>{" "}
                founded by
                <span className="text-header">
                  {" "}
                  Jacques and Lysielle Cariot
                </span>
                . Today, the{" "}
                <span className="text-primary">second generation</span>,
                <span className="text-header"> Clément and Kevin Cariot</span>,
                proudly
                <span className="text-highlight">
                  {" "}
                  carry on the tradition
                </span>{" "}
                with the same
                <span className="text-accent"> passion</span>.
              </p>
              <p className="text-base leading-relaxed text-brand-navy/80">
                A <span className="text-header">family restaurant</span> where
                <span className="text-highlight"> authenticity</span>,
                <span className="text-highlight"> warmth</span>, and
                <span className="text-highlight"> know-how</span> are passed
                down from generation to generation. Our
                <span className="text-primary">
                  {" "}
                  elegant French bistro
                </span>{" "}
                celebrates
                <span className="text-accent"> Provence cuisine</span>,
                <span className="text-accent"> artisanal savoir-faire</span>,
                and the{" "}
                <span className="text-highlight">
                  stories shared around the table
                </span>
                .
              </p>
            </Reveal>
            <Reveal className="relative">
              <div className="absolute -inset-4 -left-6 -top-8 hidden rounded-[2.5rem] border border-brand-gold/40 md:block" />
              <ImageOptimized
                src={familyImageWebp}
                fallbackSrc={familyImage}
                alt="The Cariot family at Bleu Provence with smiles and warmth"
                className="relative mt-14 rounded-[2rem] object-cover shadow-2xl md:mt-0 w-full h-full aspect-[4/3]"
                loading="lazy"
              />
            </Reveal>
          </div>
        </section>

        <section
          id="philosophy"
          className="scroll-mt-[30px] md:scroll-mt-[75px] bg-brand-cream py-20"
        >
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
              <Reveal className="space-y-6">
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
                  Our Philosophy
                </p>
                <h2 className="text-3xl text-brand-navy md:text-4xl">
                  <strong>Simple, refined, and flavorful</strong> cuisine
                  crafted from
                  <strong> fresh local ingredients</strong>
                </h2>
                <p className="text-base leading-relaxed text-brand-navy/80">
                  <span className="text-primary">Bleu Provence</span> embodies
                  the true spirit of the
                  <span className="text-header"> French bistro</span>:
                  <span className="text-highlight">
                    {" "}
                    simple, refined, and flavorful cuisine
                  </span>{" "}
                  made from
                  <span className="text-accent">
                    {" "}
                    fresh, raw, and unprocessed ingredients
                  </span>
                  . Many of our products come directly from our{" "}
                  <span className="text-primary">farm</span>, ensuring
                  <span className="text-highlight">
                    {" "}
                    unmatched flavors and freshness
                  </span>
                  .
                </p>
                <p className="text-base leading-relaxed text-brand-navy/80">
                  Every dish tells the story of
                  <span className="text-highlight"> homemade flavor</span> and
                  <span className="text-highlight"> authentic terroir</span>.
                  From
                  <span className="text-accent"> sun-drenched produce</span> to
                  <span className="text-accent"> delicate herbs</span>, our
                  <span className="text-primary"> cuisine</span> celebrates
                  <span className="text-highlight">
                    {" "}
                    Provençal tradition and excellence
                  </span>
                  .
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {PHILOSOPHY_VALUES.map((value) => (
                    <Reveal
                      key={value}
                      className="flex items-center gap-3 rounded-2xl border border-brand-gold/30 bg-white/60 px-5 py-4"
                    >
                      <Sparkles
                        className="h-5 w-5 text-brand-gold"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-brand-navy/80">
                        {value}
                      </span>
                    </Reveal>
                  ))}
                </div>
              </Reveal>
              <div className="flex flex-col md:flex-col-reverse items-center">
                <Reveal className="mb-8 md:mt-12">
                  <Link
                    to="/menu"
                    className={cn(
                      buttonSecondary,
                      "text-brand-navy border-brand-gold",
                    )}
                  >
                    Explore Our Menu
                  </Link>
                </Reveal>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Reveal className="rounded-3xl bg-white/60 p-4 shadow-lg">
                    <ImageOptimized
                      src={escargotImageWebp}
                      fallbackSrc={escargotImage}
                      alt="Fine dining dish plated with precision at Bleu Provence"
                      className="h-full w-full rounded-2xl object-cover"
                      loading="lazy"
                    />
                  </Reveal>
                  <Reveal className="row-span-2 rounded-3xl bg-white/40 p-4 shadow-lg">
                    <ImageOptimized
                      src={tableWebp}
                      fallbackSrc={table}
                      alt="Fresh produce harvested for Bleu Provence cuisine"
                      className="h-full w-full rounded-2xl object-cover"
                      loading="lazy"
                    />
                  </Reveal>
                  <Reveal className="rounded-3xl bg-white/40 p-4 shadow-lg">
                    <ImageOptimized
                      src={cakeWebp}
                      fallbackSrc={cake}
                      alt="Fresh herbs used in Bleu Provence dishes"
                      className="h-full w-full rounded-2xl object-cover"
                      loading="lazy"
                    />
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="wine"
          className="scroll-mt-[30px] md:scroll-mt-[75px] relative overflow-hidden bg-brand-navy py-24 md:py-30 lg:py-40 text-brand-cream"
        >
          <div
            className="absolute inset-0 opacity-70"
            style={backgroundStyle}
          />
          <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 md:flex-row md:items-center md:px-8">
            <Reveal className="space-y-6 md:w-3/5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/90">
                Our Wine Cellar
              </p>
              <h2 className="text-3xl md:text-4xl">
                Our passion for wine honors artisan winemakers and terroir
                distinctions
              </h2>
              <p className="text-base leading-relaxed text-brand-cream/80">
                Our wine list features over 3,000 carefully selected references.
                A tribute to artisan winemakers, devoted to their craft and
                their land. Authentic terroir wines, chosen to elevate every
                dish and every moment.
              </p>
              <div className="grid gap-6 sm:grid-cols-2">
                <Reveal className="rounded-3xl border border-white/20 bg-white/5 p-6">
                  <div className="flex items-center gap-4">
                    <Wine
                      className="h-10 w-10 text-brand-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-2xl font-semibold text-brand-gold">
                        3,000+
                      </p>
                      <p className="text-sm uppercase tracking-[0.2em] text-brand-cream/70">
                        Wine references
                      </p>
                    </div>
                  </div>
                </Reveal>
                <Reveal className="rounded-3xl border border-white/20 bg-white/5 p-6">
                  <div className="flex items-center gap-4">
                    <Sparkles
                      className="h-10 w-10 text-brand-gold"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-2xl font-semibold text-brand-gold">
                        Artisan Domaines
                      </p>
                      <p className="text-sm uppercase tracking-[0.2em] text-brand-cream/70">
                        Curated terroirs
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>
            </Reveal>
            <Reveal className="md:w-2/5 flex flex-col items-center">
              <div className="rounded-3xl border border-brand-gold/30 bg-white/10 p-8 shadow-2xl backdrop-blur mb-8 md:mb-0">
                <h3 className="text-3xl font-semibold text-brand-gold">
                  Wine Award Legacy
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-brand-cream/80">
                  For 20 years since 2005, our restaurant has been honored with
                  prestigious wine awards, celebrating our curated selection of
                  rare vintages and organic Provence wines. Our sommeliers craft
                  exquisite food and wine pairings that elevate the essence of
                  our cuisine.
                </p>
              </div>
              <a
                href={WINE_LIST_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonSecondary,
                  "text-brand-gold border-brand-gold my-5 lg:mt-10",
                )}
              >
                Check Our Wine List
                <SquareArrowOutUpRight
                  className="h-4 w-4 mt-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="https://www.bleuprovencefinewines.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonSecondary,
                  "text-brand-gold border-brand-gold",
                )}
              >
                Shop Wine Online
                <SquareArrowOutUpRight
                  className="h-4 w-4 mt-1"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </div>
        </section>

        <section id="reservation" className="bg-brand-cream/70 py-24">
          <div className="mx-auto max-w-5xl px-4 text-center md:px-8">
            <Reveal className="mx-auto flex max-w-2xl flex-col gap-4">
              <p className="inline-flex items-center gap-2 self-center text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/80">
                Reservation
              </p>
              <h2 className="text-3xl text-brand-navy md:text-4xl">
                Ready to Experience Bleu Provence?
              </h2>
              <p className="text-base leading-relaxed text-brand-navy/80">
                Reserve your table to savour farm-to-table Provence cuisine, or
                explore our cellar of terroir wines to elevate every
                celebration. We look forward to welcoming you in the heart of
                Naples.
              </p>
            </Reveal>
            <Reveal className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={RESY_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonPrimary}
              >
                Book a Table
                <SquareArrowOutUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={WINE_LIST_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonSecondary,
                  "text-brand-navy border-brand-gold",
                )}
              >
                Explore Our Wines
                <SquareArrowOutUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
            <Reveal className="mt-12 grid gap-8 text-left sm:grid-cols-3">
              <div className="space-y-3 rounded-3xl border border-brand-gold/30 bg-white/70 p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/80">
                  Visit
                </h3>
                <a
                  className="flex items-start gap-2 text-sm text-brand-navy/80"
                  href={CONTACT_INFO.location.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin
                    className="mt-1 h-5 w-5 flex-shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />{" "}
                  {CONTACT_INFO.location.address}
                </a>
                <div className="flex items-start gap-2 text-sm text-brand-navy/70">
                  <CircleParking
                    className="h-5 w-5 flex-shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  Complimentary valet parking available nightly
                </div>
              </div>
              <div className="space-y-3 rounded-3xl border border-brand-gold/30 bg-white/70 p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/80">
                  Hours
                </h3>
                <p className="flex items-start gap-2 text-sm text-brand-navy/80">
                  <Clock
                    className="mt-1 h-5 w-5 flex-shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  Sunday – Thursday: 5pm – 9pm
                  <br />
                  Friday – Saturday: 5pm – 10pm
                </p>
                <p className="ml-7 text-sm text-brand-navy/60">Open all week</p>
              </div>
              <div className="space-y-3 rounded-3xl border border-brand-gold/30 bg-white/70 p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/80">
                  Contact
                </h3>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="flex items-center gap-2 text-sm text-brand-navy/80 transition hover:text-brand-gold"
                >
                  <Phone
                    className="h-5 w-5 text-brand-gold"
                    aria-hidden="true"
                  />{" "}
                  {CONTACT_INFO.phoneFormatted}
                </a>
                <a
                  href="mailto:bleuprovencenaples@hotmail.com"
                  className="flex items-start gap-2 text-sm text-brand-navy/80 transition hover:text-brand-gold"
                >
                  <Mail
                    className="h-5 w-5 flex-shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />{" "}
                  <span className="break-all">{CONTACT_INFO.email}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </PageLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <BackToTopButton />
    </>
  );
}
