import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Wine,
  SquareArrowOutUpRight,
} from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import jacquesAndWineImage from "/client/assets/images/Jacques.jpg";
import heroImage from "/client/assets/images/Bouillabaisse.jpg";
import aperitifImage from "/client/assets/images/aperitif.jpg";
import escargotImage from "/client/assets/images/Escargot.jpg";
import loupImage from "/client/assets/images/Loup.jpg";
import logoImage from "/client/assets/images/logo_bleu_provence.png";

const familyImage =
  "https://cdn.builder.io/api/v1/image/assets%2Fcc06dbfc6300499ebe233be76649296d%2F74664ba0877740b5ba0dab1b2563f997";

const buttonPrimary =
  "inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3 font-semibold text-brand-navy shadow-lg shadow-brand-gold/40 transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold hover:text-white";
const buttonSecondary =
  "inline-flex items-center gap-2 rounded-full border border-brand-gold px-6 py-3 font-semibold text-brand-cream transition duration-300 hover:-translate-y-0.5 hover:bg-brand-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold";

function useDocumentHead({
  title,
  description,
  keywords,
}: {
  title: string;
  description?: string;
  keywords?: string;
}) {
  useEffect(() => {
    const previousTitle = document.title;

    const ensureMeta = (name: string) => {
      let element = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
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

    document.title = title;
    if (description !== undefined) {
    descriptionMeta.element.setAttribute("content", description);
    }
    if (keywords !== undefined) {
    keywordsMeta.element.setAttribute("content", keywords);
    }

    return () => {
      document.title = previousTitle;

      if (previousDescription !== null) {
        descriptionMeta.element.setAttribute("content", previousDescription);
      } else if (descriptionMeta.created) {
        descriptionMeta.element.remove();
      } else {
        descriptionMeta.element.removeAttribute("content");
      }

      if (previousKeywords !== null) {
        keywordsMeta.element.setAttribute("content", previousKeywords);
      } else if (keywordsMeta.created) {
        keywordsMeta.element.remove();
      } else {
        keywordsMeta.element.removeAttribute("content");
      }
    };
  }, [title, description, keywords]);
}

  // Hook personnalisé pour détecter si l'appareil est mobile
  const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth <= 768); // 768px comme seuil pour mobile
      };

      checkMobile(); // Vérifie au chargement
      window.addEventListener("resize", checkMobile); // Met à jour lors du redimensionnement

      return () => window.removeEventListener("resize", checkMobile); // Nettoyage
  const useIsMobile = () => {

    return isMobile;
  };
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
      const checkMobile = () => {
        setIsMobile(window.innerWidth <= 768); // 768px comme seuil pour mobile
      };

      checkMobile(); // Vérifie au chargement
      window.addEventListener("resize", checkMobile); // Met à jour lors du redimensionnement

      return () => window.removeEventListener("resize", checkMobile); // Nettoyage
  }, []);

    return isMobile;
  };
  const isMobile = useIsMobile();

  useDocumentHead({
    title: "Bleu Provence | French Family Restaurant & Wine Cellar",
    description:
      "Bleu Provence is a French family restaurant in Nice offering Provence cuisine, terroir wines, and farm-to-table dining since 1999.",
    keywords:
      "family restaurant, French bistro, Provence cuisine, fine wines, farm-to-table, terroir wines",
  });

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Bleu Provence",
    image: heroImage,
    description:
      "Bleu Provence is a family-owned French bistro in Naples Florida, serving Provence cuisine, farm-to-table dishes, and more than 3,000 terroir wines.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1234 8th street south",
      addressLocality: "Naples",
      postalCode: "34102",
      addressCountry: "US",
    },
    url: "https://bleuprovencenaples.com",
    telephone: "+1 (239) 261-8239",
    priceRange: "€€€",
    servesCuisine: ["French", "Provence", "Farm-to-table"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "17:00",
        closes: "23:00",
      },
    ],
    sameAs: ["https://www.instagram.com", "https://www.facebook.com"], // TODO: add real social networks link 
  };

  return (
    <>
      <PageLayout>
        <section
          id="home"
          className="relative flex min-h-[95vh] items-center justify-center overflow-hidden pb-8 pt-8 md:pb-0 md:pb-0"
        >
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Elegant dining room at Bleu Provence with warm lighting"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/85 via-brand-navy/70 to-brand-navy/30" />
          </div>
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center text-brand-cream md:px-8">
            <Reveal className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-brand-gold/90 md:mb-4 md:mt-[-50px]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              Cariot Family · Since 1999
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </Reveal>
            <Reveal className="md:mb-2">
              <img
                src={logoImage}
                alt="Fresh herbs used in Bleu Provence dishes"
                className="h-40 w-full md:h-48 rounded-2xl object-cover"
                loading="lazy"
              />
            </Reveal>
            <Reveal as="h1" className="mt-6 text-4xl leading-tight md:text-6xl">
              Family Bistro Since 1999
            </Reveal>
            <Reveal className="mt-6 text-lg text-brand-cream/90 md:text-xl">
              Authentic cuisine, fine wines, and the spirit of Provence. A
              refined French bistro where craftsmanship meets warm hospitality.
            </Reveal>
            <Reveal>
              <a
                href="#our-story"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById("our-story");
                  if (element) {
                    // Calculate position with 75px offset
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition =
                      elementPosition + window.pageYOffset - 30;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: "smooth",
                    });
                  }
                }}
                className={`${buttonPrimary} mt-6`}
              >
                Discover Our Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
            <div className="mt-10 grid w-full gap-4 text-left sm:grid-cols-3">
              {[
                "Authentic Provence cuisine",
                "Genuine Ingredients, Locally Sourced",
                "Fine wines & terroir cellar",
              ].map((highlight, index) => (
                <Reveal
                  key={highlight}
                  className="flex items-center gap-3 rounded-3xl bg-white/10 px-6 py-4 backdrop-blur"
                >
                  <CheckCircle2
                    className="h-5 w-5 text-brand-gold"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium uppercase tracking-wider text-brand-cream/90">
                    {highlight}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:bg-gradient-to-t md:from-background/95 md:to-transparent" />
        </section>

        <section id="our-story" className="bg-brand-cream/60 py-20">
          <div className="mx-auto grid max-w-6xl gap-14 px-4 md:grid-cols-2 md:px-8 md:gap-20">
            <Reveal className="space-y-6">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
                Our Story
              </p>
              <h2 className="text-3xl text-brand-navy md:text-4xl">
                A <strong>French family</strong> restaurant rooted in
                <strong> authenticity</strong> and <strong>warmth</strong>
              </h2>
              <p className="text-base leading-relaxed text-brand-navy/80">
                Since <span className="text-primary">1999</span>,
                <span className="text-primary"> Bleu Provence</span> has been a
                <span className="text-neutral"> family-owned institution</span>{" "}
                founded by
                <span className="text-neutral">
                  Jacques and Lysielle Cariot
                </span>
                . Today, the{" "}
                <span className="text-primary">second generation</span>,
                <span className="text-neutral"> Clément and Kevin Cariot</span>,
                proudly
                <span className="text-highlight">
                  {" "}
                  carry on the tradition
                </span>{" "}
                with the same
                <span className="text-accent"> passion</span>.
              </p>
              <p className="text-base leading-relaxed text-brand-navy/80">
                A <span className="text-neutral">family restaurant</span> where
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
              <img
                src={familyImage}
                alt="The Cariot family at Bleu Provence with smiles and warmth"
                className="relative mt-14 rounded-[2rem] object-cover shadow-2xl md:mt-0 w-full h-full aspect-[4/3]"
                loading="lazy"
              />
            </Reveal>
          </div>
        </section>

        <section id="philosophy" className="bg-brand-cream py-20">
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
                  <span className="text-neutral"> French bistro</span>:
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
                  <span className="text-primary">own farm</span>, ensuring
                  <span className="text-highlight">
                    {" "}
                    unmatched freshness and quality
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
                  <span className="text-primary"> Provence cuisine</span>{" "}
                  celebrates
                  <span className="text-highlight">
                    {" "}
                    tradition and excellence
                  </span>
                  .
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    "Where Freshness Meets Excellence",
                    "Seasonal Provence recipes",
                    "Handcrafted sauces & desserts",
                    "Sustainable sourcing",
                  ].map((value, index) => (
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
                  <a
                    href="#philosophy"
                    className={cn(
                      buttonSecondary,
                      "text-brand-navy border-brand-gold",
                    )}
                  >
                    Explore Our Menu
                  </a>
                </Reveal>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Reveal className="rounded-3xl bg-white/60 p-4 shadow-lg">
                    <img
                      src={loupImage}
                      alt="Fine dining dish plated with precision at Bleu Provence"
                      className="h-full w-full rounded-2xl object-cover"
                      loading="lazy"
                    />
                  </Reveal>
                  <Reveal className="row-span-2 rounded-3xl bg-white/40 p-4 shadow-lg">
                    <img
                      src={aperitifImage}
                      alt="Fresh produce harvested for Bleu Provence cuisine"
                      className="h-full w-full rounded-2xl object-cover"
                      loading="lazy"
                    />
                  </Reveal>
                  <Reveal className="rounded-3xl bg-white/40 p-4 shadow-lg">
                    <img
                      src={escargotImage}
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
          className="relative overflow-hidden bg-brand-navy py-24 md:py-30 lg:py-40 text-brand-cream"
        >
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage: `linear-gradient(rgba(12, 23, 45, 0.85), rgba(12, 23, 45, 0.92)), url(${jacquesAndWineImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              ...(isMobile ? {} : { backgroundAttachment: "fixed" }), // Applique backgroundAttachment uniquement si ce n'est pas mobile
            }}
          />
          <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-4 md:flex-row md:items-center md:px-8">
            <Reveal className="space-y-6 md:w-3/5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/90">
                Our Wine Cellar
              </p>
              <h2 className="text-3xl md:text-4xl">
                Our passion for wine celebrates artisan winemakers and terroir
                excellence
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
            <Reveal className="md:w-2/5">
              <div className="rounded-3xl border border-brand-gold/30 bg-white/10 p-8 shadow-2xl backdrop-blur">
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
                <a
                  href="https://www.bleuprovencefinewines.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center gap-2 text-xl font-semibold text-brand-gold"
                >
                  Shop Wine Online
                  <SquareArrowOutUpRight
                    className="h-4 w-4 mt-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="https://siteinsider.com/wine-home"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-xl font-semibold text-brand-gold"
                >
                  Check Our Wine List
                  <SquareArrowOutUpRight
                    className="h-4 w-4 mt-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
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
                Nice.
              </p>
            </Reveal>
            <Reveal className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="https://resy.com/cities/naples-fl/venues/bleu-provence"
                target="_blank"
                rel="noopener noreferrer"
                id="resyButton-CMCviHKoTuhiAdDmshZJu"
                className={buttonPrimary}
              >
                Book a Table
                <SquareArrowOutUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://siteinsider.com/wine-home"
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
                <p className="flex items-start gap-2 text-sm text-brand-navy/80">
                  <MapPin
                    className="mt-1 h-5 w-5 text-brand-gold"
                    aria-hidden="true"
                  />{" "}
                  1234 8th Street South, Naples, FL 34102
                </p>
              </div>
              <div className="space-y-3 rounded-3xl border border-brand-gold/30 bg-white/70 p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/80">
                  Hours
                </h3>
                <p className="flex items-start gap-2 text-sm text-brand-navy/80">
                  <Clock
                    className="mt-1 h-5 w-5 text-brand-gold"
                    aria-hidden="true"
                  />
                  Monday – Sunday: 5pm – 11pm
                </p>
                <p className="ml-7 text-sm text-brand-navy/60">Open all week</p>
              </div>
              <div className="space-y-3 rounded-3xl border border-brand-gold/30 bg-white/70 p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/80">
                  Contact
                </h3>
                <a
                  href="tel:+12392618239"
                  className="flex items-center gap-2 text-sm text-brand-navy/80 transition hover:text-brand-navy"
                >
                  <Phone
                    className="h-5 w-5 text-brand-gold"
                    aria-hidden="true"
                  />{" "}
                  +1 (239) 261-8239
                </a>
                <a
                  href="mailto:bleuprovencenaples@hotmail.com"
                  className="flex items-start gap-2 text-sm text-brand-navy/80 transition hover:text-brand-navy"
                >
                  <Mail
                    className="h-5 w-5 flex-shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />{" "}
                  <span className="break-all">
                    bleuprovencenaples@hotmail.com
                  </span>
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
    </>
  );
}
