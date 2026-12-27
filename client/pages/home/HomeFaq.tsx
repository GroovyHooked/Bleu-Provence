import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { HOME_FAQ_ITEMS } from "@/data/home-faq";

export default function HomeFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="border-t border-brand-gold/20 bg-brand-cream/45 py-20 md:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
            <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/80" aria-hidden="true" />
            Before You Visit
            <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/80" aria-hidden="true" />
          </p>
          <h2
            id="home-faq-heading"
            className="mt-4 text-3xl font-normal leading-[1.18] text-brand-navy md:text-[2.4rem]"
          >
            Frequently Asked Questions
          </h2>
        </Reveal>

        <div className="faq-accordion divide-y divide-brand-gold/25 border-y border-brand-gold/25">
          {HOME_FAQ_ITEMS.map((item) => (
            <details key={item.id} className="group py-1">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left font-display text-lg font-medium leading-snug text-brand-navy transition-colors hover:text-bleuProvence-goldAccessible select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy md:text-xl">
                <span>{item.question}</span>
                <ChevronDown
                  className="faq-chevron h-5 w-5 shrink-0 text-brand-gold"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-6 pr-8 text-[16px] leading-[1.78] text-brand-navy/80">
                {item.id === "private-events" ? (
                  <p>
                    Yes. Bleu Provence offers intimate private dining spaces,
                    our garden patio, and our award-winning Wine Cellar for
                    private dinners, wine tastings, weddings, and corporate
                    gatherings. Visit our{" "}
                    <Link
                      to="/spaces"
                      className="text-brand-navy underline decoration-brand-gold/70 underline-offset-4 transition-colors hover:text-bleuProvence-goldAccessible"
                    >
                      Private Events page
                    </Link>{" "}
                    or call (239) 261-8239 to inquire.
                  </p>
                ) : (
                  <p>{item.answer}</p>
                )}
              </div>
            </details>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            to="/faq"
            className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.14em] text-brand-navy transition-colors hover:text-bleuProvence-goldAccessible"
          >
            <span>View All Frequently Asked Questions</span>
            <ArrowRight
              className="h-4 w-4 text-brand-gold transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
