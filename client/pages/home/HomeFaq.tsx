import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { HOME_FAQ_ITEMS } from "@/data/home-faq";

export default function HomeFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="border-t border-brand-gold/20 bg-brand-cream/50 py-20 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-architects text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
            Before You Visit
          </p>
          <h2
            id="home-faq-heading"
            className="mt-3 text-3xl text-brand-navy md:text-4xl"
          >
            Frequently Asked Questions
          </h2>
        </Reveal>

        <div className="faq-accordion divide-y divide-brand-gold/25 border-y border-brand-gold/25">
          {HOME_FAQ_ITEMS.map((item) => (
            <details key={item.id} className="group py-1">
              <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left font-display text-lg font-medium leading-snug text-brand-navy select-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy md:text-xl">
                <span>{item.question}</span>
                <ChevronDown
                  className="faq-chevron h-5 w-5 shrink-0 text-brand-gold"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-6 pr-8 text-base leading-relaxed text-brand-navy/80">
                {item.id === "private-events" ? (
                  <p>
                    Yes. Bleu Provence offers intimate private dining spaces,
                    our garden patio, and our award-winning Wine Cellar for
                    private dinners, wine tastings, weddings, and corporate
                    gatherings. Visit our{" "}
                    <Link
                      to="/spaces"
                      className="text-brand-navy underline decoration-brand-gold/70 underline-offset-4 transition-colors hover:text-brand-gold"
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
      </div>
    </section>
  );
}
