import { useEffect } from "react";
import {
  Users,
  Calendar,
  MapPin,
  Wine,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

// Placeholder images - you can replace these with actual space images
const mainDiningImage = "/client/assets/images/main-dining-room.jpg";
const craytonRoomImage = "/client/assets/images/Crayton-Room.JPG";
const wineCellarImage = "/client/assets/images/wine-cellar.JPEG";

const buttonPrimary =
  "inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3 font-semibold text-brand-navy shadow-lg shadow-brand-gold/40 transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold hover:text-white";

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

export default function Spaces() {
  useDocumentHead({
    title: "Bleu Provence | Private Events & Spaces",
    description:
      "Discover our elegant private spaces at Bleu Provence - The Main Dining Room, The Crayton Room, and The Wine Cellar. Perfect for weddings, corporate events, and special celebrations.",
    keywords:
      "private events, wedding venue, corporate events, private dining, event spaces, Bleu Provence",
  });

  const spaces = [
    {
      id: "main-dining",
      name: "The Main Dining Room",
      capacity: "Up to 80 guests",
      description:
        "Overlooking the serene Outdoor Garden and offering a glimpse into the bustling kitchen — the heart of Bleu Provence, the Main Dining Room combines elegance with warmth. With a capacity to accommodate up to 80 guests, it is the perfect venue for hosting private luncheons, dinner receptions, and special celebrations in an inviting and sophisticated atmosphere.",
      image: mainDiningImage,
      features: [
        "Private luncheons",
        "Dinner receptions",
        "Special celebrations",
        "Elegant atmosphere",
      ],
    },
    {
      id: "crayton-room",
      name: "The Crayton Room",
      capacity: "Up to 60 guests",
      description:
        "The Crayton Room presents a stunning open-air venue with sweeping views of Crayton Cove, comfortably accommodating up to 60 guests. For a more comprehensive event experience, it can be paired with the Wine Cellar—an ideal combination for hosting elegant private dinners, receptions, or special gatherings.",
      image: craytonRoomImage,
      features: [
        "Open-air venue",
        "Crayton Cove views",
        "Private dinners",
        "Receptions",
      ],
    },
    {
      id: "wine-cellar",
      name: "The Wine Cellar",
      capacity: "Up to 24 guests",
      description:
        "Bleu Provence's Wine Cellar offers an intimate and sophisticated setting, ideal for entertaining dinner parties of up to 24 guests. Surrounded by our internationally acclaimed Wine Spectator Grand Award-winning collection of over 7,000 bottles, the Wine Room provides a warm, elegant, and private setting. For larger gatherings, the Wine Cellar transforms into a charming reception space—perfect for welcoming guests with hors d'oeuvres and champagne before transitioning to the Crayton Room.",
      image: wineCellarImage,
      features: [
        "Intimate dinners",
        "Wine tasting events",
        "Private gatherings",
        "Reception space",
      ],
    },
  ];

  const eventTypes = [
    "Wedding",
    "Private Events",
    "Birthday / Anniversary",
    "Gala",
    "Seminars",
  ];

  const services = [
    {
      title: "Service Included",
      items: [
        "Round tables for 6-8 to 10 guests",
        "White tablecloths",
        "Matching cutlery and glassware",
        "Service provided by our team, until 1:00 AM (subject to authorization)",
        "Your event up to 200 guests",
      ],
    },
    {
      title: "Complimentary Valet Parking",
      items: [
        "Available every day from November through May",
        "From June onward, valet parking is complimentary on Fridays and Saturdays only",
      ],
    },
  ];

  const recommendations = [
    "Wedding Planner",
    "Rentals: Equipment / Dance floor / Linens",
    "Entertainment: Musicians",
    "Florists",
    "Transportation services",
  ];

  const pricingOptions = [
    "Full buyout",
    "Partial buyout",
    "Room privatization",
  ];

  return (
    <>
      <PageLayout>
        {/* Hero Section */}
        <section
          id="spaces-hero"
          className="scroll-mt-[75px] relative flex min-h-[70vh] items-center justify-center overflow-hidden pb-8 pt-8 md:pb-0 md:pt-0"
        >
          <div className="absolute inset-0">
            <img
              src={mainDiningImage}
              alt="Elegant dining spaces at Bleu Provence"
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/85 via-brand-navy/70 to-brand-navy/30" />
          </div>
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center text-brand-cream md:px-8">
            <Reveal className="flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-brand-gold/90 md:mb-4">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              Private Events & Spaces
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </Reveal>
            <Reveal as="h1" className="mt-6 text-4xl leading-tight md:text-6xl">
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
            <Reveal>
              <a
                href="#our-spaces"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById("our-spaces");
                  if (element) {
                    element.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    });
                  }
                }}
                className={`${buttonPrimary} mt-6`}
              >
                Explore Our Spaces
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:bg-gradient-to-t md:from-background/95 md:to-transparent" />
        </section>

        {/* Spaces Section */}
        <section
          id="our-spaces"
          className="scroll-mt-[75px] bg-brand-cream/60 py-20"
        >
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <Reveal className="text-center">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
                Our Venues
              </p>
              <h2 className="mt-4 text-3xl text-brand-navy md:text-4xl">
                Three Distinct Spaces,
                <br />
                <strong>One Unforgettable Experience</strong>
              </h2>
            </Reveal>

            <div className="mt-16 space-y-24">
              {spaces.map((space, index) => (
                <Reveal key={space.id}>
                  <div
                    className={cn(
                      "grid gap-12 md:grid-cols-2 md:items-center",
                      index % 2 === 1 && "md:grid-flow-dense",
                    )}
                  >
                    <div
                      className={cn(
                        "space-y-6",
                        index % 2 === 1 && "md:col-start-2",
                      )}
                    >
                      <div className="space-y-4">
                        <h3 className="text-2xl font-semibold text-brand-navy md:text-3xl">
                          {space.name}
                        </h3>
                        <div className="flex items-center gap-4 text-brand-gold">
                          <Users className="h-5 w-5" />
                          <span className="font-semibold">
                            {space.capacity}
                          </span>
                        </div>
                      </div>
                      <p className="text-base leading-relaxed text-brand-navy/80">
                        {space.description}
                      </p>
                      <div className="grid gap-3">
                        {space.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-center gap-3"
                          >
                            <CheckCircle2 className="h-4 w-4 text-brand-gold" />
                            <span className="text-sm font-medium text-brand-navy/80">
                              {feature}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div
                      className={cn(
                        "relative",
                        index % 2 === 1 && "md:col-start-1",
                      )}
                    >
                      <div className="absolute -inset-4 -left-6 -top-8 hidden rounded-[2.5rem] border border-brand-gold/40 md:block" />
                      <img
                        src={space.image}
                        alt={space.name}
                        className="relative mt-14 rounded-[2rem] object-cover shadow-2xl md:mt-0 w-full h-80 md:h-96"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Event Types */}
        <section className="bg-brand-navy py-20 text-brand-cream">
          <div className="mx-auto max-w-6xl px-4 md:px-8">
            <Reveal className="text-center">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/90">
                Perfect For
              </p>
              <h2 className="mt-4 text-3xl md:text-4xl">
                Events of Every Occasion
              </h2>
            </Reveal>
            <Reveal className="mt-12">
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                {eventTypes.map((eventType) => (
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
                  <p className="mt-4 text-brand-navy/80">
                    Everything you need for a seamless and memorable event
                    experience.
                  </p>
                </div>

                {services.map((service) => (
                  <div key={service.title} className="space-y-4">
                    <h3 className="text-xl font-semibold text-brand-navy">
                      {service.title}
                    </h3>
                    <div className="space-y-2">
                      {service.items.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 text-brand-gold flex-shrink-0" />
                          <span className="text-sm text-brand-navy/80">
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
                  <p className="text-brand-navy/80">
                    We will be happy to connect you with our trusted partners:
                  </p>
                  <div className="grid gap-3">
                    {recommendations.map((recommendation) => (
                      <div
                        key={recommendation}
                        className="flex items-center gap-3"
                      >
                        <Sparkles className="h-4 w-4 text-brand-gold" />
                        <span className="text-sm font-medium text-brand-navy/80">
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
                    {pricingOptions.map((option) => (
                      <div key={option} className="flex items-center gap-3">
                        <Wine className="h-4 w-4 text-brand-gold" />
                        <span className="text-sm font-medium text-brand-navy/80">
                          {option}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl bg-brand-navy/5 p-6">
                    <p className="text-sm text-brand-navy/80">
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
        <section className="bg-brand-navy py-20 text-brand-cream">
          <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
            <Reveal>
              <h2 className="text-3xl md:text-4xl">
                Ready to Plan Your Event?
              </h2>
            </Reveal>
            <Reveal className="mt-6">
              <p className="text-lg text-brand-cream/80">
                Contact our events team to discuss availability, pricing, and
                custom menus tailored to your special occasion.
              </p>
            </Reveal>
            <Reveal className="mt-8">
              <a
                href="tel:+12392618239"
                className={cn(
                  buttonPrimary,
                  "bg-brand-gold text-brand-navy hover:bg-brand-gold/90",
                )}
              >
                Contact Events Team
                <Calendar className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>
      </PageLayout>
    </>
  );
}
