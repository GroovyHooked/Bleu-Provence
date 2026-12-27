import { useMemo, useRef, useState, useCallback } from "preact/compat";
import { ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { useUmami } from "@/hooks/useUmami";
import { CONTACT_INFO, RESY_LINK } from "@/constants/contact";
import { buttonPrimary } from "@/constants/buttonStyles";
import { cn } from "@/lib/utils";
import faqItems from "@/data/faq.json";
import { faqSchema } from "@/schemas/faq-schema";

export default function Faq() {
  const { trackEvent } = useUmami();
  const jsonLd = useMemo(() => faqSchema, []);
  const accordionRef = useRef<HTMLElement | null>(null);
  const [allExpanded, setAllExpanded] = useState(false);

  useDocumentHead({
    title: "Frequently Asked Questions | Bleu Provence Naples",
    description:
      "Find answers to common questions about dinner hours, reservations, early dining specials, our award-winning wine list, dietary options, takeout, and accessibility at Bleu Provence in Naples, FL.",
    canonical: "/faq",
    jsonLd,
  });

  const syncAllExpandedState = useCallback(() => {
    const container = accordionRef.current;
    if (!container) return;
    const detailsList = container.querySelectorAll<HTMLDetailsElement>("details");
    const everyOpen =
      detailsList.length > 0 &&
      Array.prototype.every.call(detailsList, (el: HTMLDetailsElement) => el.open);
    setAllExpanded(everyOpen);
  }, []);

  const handleToggleAll = useCallback(() => {
    const container = accordionRef.current;
    if (!container) return;
    const expand = !allExpanded;
    const detailsList = container.querySelectorAll<HTMLDetailsElement>("details");
    detailsList.forEach((details) => {
      details.open = expand;
    });
    setAllExpanded(expand);
    trackEvent("faq_click_toggle_all", { action: expand ? "expand" : "collapse" });
  }, [allExpanded, trackEvent]);

  return (
    <PageLayout mainClassName="bg-brand-cream/70">
      <div className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <Reveal className="mx-auto max-w-3xl text-center mb-12 md:mb-16">
            <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
              <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/80" aria-hidden="true" />
              Plan Your Visit
              <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/80" aria-hidden="true" />
            </p>
            <h1
              id="faq-heading"
              className="mt-4 font-display font-normal text-4xl leading-[1.16] text-brand-navy md:text-5xl"
            >
              Frequently Asked Questions
            </h1>
            <p className="mt-5 text-[17px] leading-[1.8] text-brand-navy/80">
              Everything you need to know about dining with us, from dinner hours
              and reservations to our Wine Spectator Grand Award cellar and
              Provençal cuisine.
            </p>
          </Reveal>

          <section
            ref={accordionRef}
            className="faq-accordion"
            aria-labelledby="faq-heading"
          >
            <div className="mb-6 flex justify-end">
              <button
                type="button"
                aria-expanded={allExpanded}
                onClick={handleToggleAll}
                className="inline-flex items-center gap-2 rounded-full border border-brand-gold/40 bg-white/80 px-4 py-2 text-sm font-semibold text-brand-navy shadow-sm transition-colors hover:border-brand-gold hover:bg-brand-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy"
              >
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
            </div>

            <div className="space-y-4">
              {faqItems.map((item) => (
                <details
                  key={item.id}
                  id={item.id}
                  onToggle={syncAllExpandedState}
                  className="group rounded-2xl border border-brand-gold/25 bg-white/80 text-brand-navy shadow-sm transition-colors hover:border-brand-gold/50 open:border-brand-gold/60 open:shadow-md"
                >
                  <summary className="flex cursor-pointer items-center gap-3 px-6 py-5 text-left font-display text-lg font-semibold leading-snug text-brand-navy select-none rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy md:text-xl">
                    <ChevronDown
                      className="faq-chevron h-5 w-5 shrink-0 text-brand-gold"
                      aria-hidden="true"
                    />
                    <span>{item.question}</span>
                  </summary>
                  <div className="px-6 pb-6 pl-14 text-base leading-relaxed text-brand-navy/80 md:text-lg">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>

          <Reveal className="mt-14 rounded-3xl border border-brand-gold/25 bg-brand-navy p-8 text-center text-brand-cream shadow-lg md:p-10">
            <p className="font-architects text-base font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Still Have Questions?
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold md:text-3xl">
              Our Family Team Is Happy to Help
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-brand-cream/85">
              Whether you are planning an intimate evening or looking for a
              specific vintage from our cellar, reach out directly or reserve
              your table online.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={RESY_LINK}
                rel="noopener noreferrer"
                onClick={() => trackEvent("faq_click_book_table")}
                className={cn(buttonPrimary, "w-full justify-center sm:w-auto")}
              >
                Book a Table on Resy
              </a>
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                onClick={() => trackEvent("faq_click_phone")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-brand-gold px-6 py-3 font-semibold text-brand-cream transition duration-300 hover:-translate-y-0.5 hover:bg-brand-gold/10 hover:text-brand-gold sm:w-auto"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {CONTACT_INFO.phoneFormatted}
              </a>
            </div>
            <div className="mt-6 flex flex-col items-center justify-center gap-4 text-sm text-brand-cream/80 sm:flex-row sm:gap-6">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                onClick={() => trackEvent("faq_click_email")}
                className="inline-flex items-center gap-2 text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                <Mail className="h-4 w-4 text-brand-gold" aria-hidden="true" />
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.location.mapLink}
                rel="noopener noreferrer"
                onClick={() => trackEvent("faq_click_map")}
                className="inline-flex items-center gap-2 text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                <MapPin className="h-4 w-4 text-brand-gold" aria-hidden="true" />
                {CONTACT_INFO.location.address}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
      <BackToTopButton />
    </PageLayout>
  );
}
