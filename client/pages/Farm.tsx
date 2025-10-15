import { useEffect } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Instagram,
  Leaf,
  MapPin,
  Phone,
  Sparkles,
  Sun,
  Moon,
  Heart,
} from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";

// Images fictives - à remplacer par l'utilisateur
const farmHeroImage = "/client/assets/images/aperitif.jpg"; // Image temporaire
const chefBasket = "/client/assets/images/chef-basket-sombre.png"; // Image temporaire
const farmProduceImage = "/client/assets/images/Loup.jpg"; // Image temporaire
const cariotFamily = "/client/assets/images/CariotFamily_TSG_2020.jpg"; // Image temporaire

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

export default function Farm() {
  const isMobile = useIsMobile();

  useDocumentHead({
    title: "Our Farm | Bleu Provence | Sustainable Agriculture",
    description:
      "Discover our 10-acre farm in Corkscrew Swamp, where we grow organic produce for Bleu Provence using natural farming methods in harmony with nature.",
    keywords:
      "organic farm, sustainable agriculture, farm-to-table, natural farming, fresh produce, moon cycles, no pesticides",
  });

  const farmProducts = [
    {
      name: "Papayas",
      uses: ["Jam for foie gras", "Citrus sauce for black grouper"],
      icon: "🍈"
    },
    {
      name: "Sweet Potatoes",
      uses: ["Crisp chips", "Seasonal side dishes"],
      icon: "🍠"
    },
    {
      name: "Berries & Fruits",
      uses: ["Desserts", "Tartare", "Fresh garnishes"],
      icon: "🫐"
    },
    {
      name: "Tomatoes & Peppers",
      uses: ["Ratatouille", "Sauces", "Fresh salads"],
      icon: "🍅"
    },
    {
      name: "Squash & Zucchini",
      uses: ["Gratins", "Roasted vegetables", "Soups"],
      icon: "🎃"
    },
    {
      name: "Passionfruit",
      uses: ["Desserts", "Sauces", "Cocktails"],
      icon: "💛"
    }
  ];

  const farmingPrinciples = [
    {
      title: "No Chemicals",
      description: "No chemical products or pesticides are ever used",
      icon: Leaf
    },
    {
      title: "Moon Cycles",
      description: "Everything is grown in harmony with the rhythms of the moon",
      icon: Moon
    },
    {
      title: "Natural Harmony",
      description: "Guided by respect for the land, not control over it",
      icon: Heart
    },
    {
      title: "Seasonal Rhythm",
      description: "Each week's harvest shapes our seasonal menus",
      icon: Sun
    }
  ];

  return (
    <>
      <PageLayout>
        {/* Hero Section */}
        <section
          id="farm-hero"
          className="scroll-mt-[75px] relative flex min-h-[95vh] items-center justify-center overflow-hidden pb-8 pt-8 md:pb-0 md:pt-0"
        >
          <div className="absolute inset-0">
            <img
              src={cariotFamily}
              alt="Our 10-acre farm in Corkscrew Swamp with lush vegetation"
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/85 via-brand-navy/70 to-brand-navy/30" />
          </div>
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center text-brand-cream md:px-8">
            <Reveal className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-brand-gold/90 md:mb-4 md:mt-[-50px]">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              Our Sustainable Farm
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </Reveal>
            <Reveal as="h1" className="mt-6 text-4xl leading-tight md:text-6xl">
              Where Our Flavors Grow
            </Reveal>
            <Reveal className="mt-6 text-lg text-brand-cream/90 md:text-xl">
              In the heart of Corkscrew Swamp lies our 10-acre farm—where the
              chef comes to do his market. Each week's harvest shapes the day's
              special and our seasonal menus.
            </Reveal>
            <div className="mt-10 grid w-full gap-4 text-left sm:grid-cols-3">
              {[
                "100% Organic Farming",
                "Moon Cycle Harvesting",
                "Zero Chemical Products",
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

        {/* Farm Story Section */}
        <section
          id="our-farm-story"
          className="scroll-mt-[30px] md:scroll-mt-[75px] bg-brand-cream/60 py-20"
        >
          <div className="mx-auto grid max-w-6xl gap-14 px-4 md:grid-cols-2 md:px-8 md:gap-20">
            <Reveal className="space-y-6">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
                Our Farm Story
              </p>
              <h2 className="text-3xl text-brand-navy md:text-4xl">
                From <strong>Soil to Plate</strong> — Where{" "}
                <strong>Every Dish Begins</strong>
              </h2>
              <p className="text-base leading-relaxed text-brand-navy/80">
                Every harvest here tells a story. Every dish tells it again. Our
                10-acre farm in Corkscrew Swamp is more than just a source of
                ingredients—it's the heart of our culinary philosophy. Here, the
                chef walks through the fields each week, letting the season's
                bounty inspire our daily specials and seasonal menus.
              </p>
              <p className="text-base leading-relaxed text-brand-navy/80">
                Papayas become jam for foie gras and citrus sauce for black
                grouper. Sweet potatoes turn into crisp chips. Berries, mangoes,
                and passionfruit find their way into desserts and tartare, while
                tomatoes, squash, and peppers anchor our ratatouille.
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
              <img
                src={chefBasket}
                alt="Lush fields of our farm with diverse crops growing in harmony"
                className="relative mt-14 rounded-[2rem] object-cover shadow-2xl md:mt-0 w-full h-full aspect-[3/4]"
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
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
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
                  Discover the seasonal treasures that make their way from our
                  farm to your table, each ingredient carefully selected for its
                  flavor and quality.
                </p>
              </Reveal>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {farmProducts.map((product, index) => (
                <Reveal
                  key={product.name}
                  className="rounded-3xl border border-brand-gold/20 bg-white/60 p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="text-4xl mb-4">{product.icon}</div>
                  <h3 className="text-xl font-semibold text-brand-navy mb-4">
                    {product.name}
                  </h3>
                  <ul className="space-y-2">
                    {product.uses.map((use, useIndex) => (
                      <li
                        key={useIndex}
                        className="flex items-center gap-2 text-sm text-brand-navy/70"
                      >
                        <CheckCircle2 className="h-4 w-4 text-brand-gold" />
                        {use}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Farming Philosophy Section */}
        <section
          id="farming-philosophy"
          className="scroll-mt-[75px] relative overflow-hidden bg-brand-navy py-24 md:py-30 lg:py-40 text-brand-cream"
        >
          <div
            className="absolute inset-0 opacity-70"
            style={{
              backgroundImage: `linear-gradient(rgba(12, 23, 45, 0.85), rgba(12, 23, 45, 0.92)), url(${farmProduceImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              ...(isMobile ? {} : { backgroundAttachment: "fixed" }),
            }}
          />
          <div className="relative mx-auto max-w-6xl px-4 md:px-8">
            <div className="text-center mb-16">
              <Reveal>
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/90">
                  Our Farming Philosophy
                </p>
              </Reveal>
              <Reveal>
                <h2 className="mt-4 text-3xl md:text-4xl">
                  Growing in Harmony with Nature
                </h2>
              </Reveal>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {farmingPrinciples.map((principle, index) => (
                <Reveal
                  key={principle.title}
                  className="rounded-3xl border border-white/20 bg-white/5 p-8 text-center backdrop-blur"
                >
                  <principle.icon
                    className="h-12 w-12 text-brand-gold mx-auto mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="text-xl font-semibold text-brand-gold mb-3">
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-brand-cream/80">
                    {principle.description}
                  </p>
                </Reveal>
              ))}
            </div>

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
            <Reveal className="mx-auto flex max-w-2xl flex-col gap-4">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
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
              <a
                href="../menu"
                className={cn(buttonPrimary, "text-brand-navy")}
              >
                View Our Menu
              </a>
              <a
                href="#reservation"
                className={cn(
                  buttonSecondary,
                  "text-brand-navy border-brand-gold",
                )}
              >
                Make a Reservation
              </a>
            </Reveal>
            <Reveal className="mt-12 grid gap-8 text-left sm:grid-cols-3">
              <div className="md:flex md:justify-center">
                <p className="flex items-start gap-2 text-sm text-brand-navy/80">
                  <MapPin className="mt-0.5 h-4 w-4 text-brand-gold" />
                  1234 8th Street South, Naples, FL 34102
                </p>
              </div>
              <div className="md:flex md:justify-center">
                <p className="flex items-start gap-2 text-sm text-brand-navy/80">
                  <Clock className="mt-0.5 h-4 w-4 text-brand-gold" />
                  Open Daily: 5:00 PM - 11:00 PM
                </p>
              </div>
              <div className="md:flex md:justify-center">
                <a
                  href="tel:+12392618239"
                  className="flex items-start gap-2 text-sm text-brand-navy/80 hover:text-brand-gold transition-colors"
                >
                  <Phone className="mt-0.5 h-4 w-4 text-brand-gold" />
                  +1 (239) 261-8239
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </PageLayout>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Farm",
            name: "Bleu Provence Farm",
            description:
              "10-acre organic farm in Corkscrew Swamp providing fresh produce for Bleu Provence restaurant using sustainable farming methods.",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Corkscrew Swamp",
              addressRegion: "FL",
              addressCountry: "US",
            },
            url: "https://bleuprovencenaples.com/farm",
            telephone: "+1 (239) 261-8239",
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "Farm Products",
              itemListElement: farmProducts.map((product, index) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Product",
                  name: product.name,
                  description: `Organic ${product.name.toLowerCase()} used in ${product.uses.join(" and ")}`,
                },
              })),
            },
          }),
        }}
      />
    </>
  );
}