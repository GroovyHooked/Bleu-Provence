import { CircleParking, MapPin, Clock, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { buttonPrimary, buttonSecondary } from "@/constants/buttonStyles";
import { CONTACT_INFO, RESY_LINK, WINE_LIST_LINK } from "@/constants/contact";
import { useUmami } from "@/hooks/useUmami";

export default function Reservation() {
  const { trackEvent } = useUmami();
  return (
    <section id="reservation" className="bg-brand-cream/75 py-24 md:py-28">
      <div className="mx-auto max-w-5xl px-4 text-center md:px-8">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-4">
          <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
            <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/80" aria-hidden="true" />
            Reservation
            <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/80" aria-hidden="true" />
          </p>
          <h2 className="text-3xl font-normal leading-[1.18] text-brand-navy md:text-[2.6rem] text-balance">
            Ready to Experience Bleu Provence?
          </h2>
          <p className="text-[17px] leading-[1.8] text-brand-navy/80">
            Reserve your table to savor farm-to-table Provence cuisine, or
            explore our cellar of terroir wines to elevate every celebration.
            Located in the heart of Crayton Cove in Old Naples, moments from 5th
            Avenue South, we look forward to welcoming you.
          </p>
        </Reveal>
        <Reveal className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={RESY_LINK}
            rel="noopener noreferrer"
            onClick={() => trackEvent("home_reservation_click_book_table")}
            className={cn(buttonPrimary, "min-w-[180px]")}
          >
            Book a Table
          </a>
          <a
            href={WINE_LIST_LINK}
            rel="noopener noreferrer"
            onClick={() => trackEvent("home_reservation_click_wines_list")}
            className={cn(
              buttonSecondary,
              "min-w-[180px] text-brand-navy border-brand-navy/80 hover:text-brand-cream hover:bg-brand-navy hover:border-brand-navy",
            )}
          >
            Explore Our Wines
          </a>
        </Reveal>
        <Reveal className="mt-14 grid gap-6 text-left sm:grid-cols-3">
          <div className="space-y-4 rounded-2xl border border-brand-gold/25 bg-white/85 p-7 shadow-editorial transition-all duration-300 hover:border-brand-gold/50 hover:shadow-editorial-hover">
            <h3 className="border-b border-brand-gold/25 pb-3 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-bleuProvence-goldAccessible">
              Visit
            </h3>
            <a
              className="flex items-start gap-2.5 text-[15px] leading-relaxed text-brand-navy/85 transition-colors hover:text-bleuProvence-goldAccessible"
              href={CONTACT_INFO.location.mapLink}
              rel="noopener noreferrer"
              onClick={() => trackEvent("home_reservation_click_contact_map")}
            >
              <MapPin
                className="mt-1 h-4 w-4 flex-shrink-0 text-brand-gold"
                aria-hidden="true"
              />
              <span>{CONTACT_INFO.location.address}</span>
            </a>
            <div className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-navy/70">
              <CircleParking
                className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-gold"
                aria-hidden="true"
              />
              <span>
                Complimentary valet parking available nightly from November
                through May (Fridays &amp; Saturdays from June through October).
              </span>
            </div>
          </div>
          <div className="space-y-4 rounded-2xl border border-brand-gold/25 bg-white/85 p-7 shadow-editorial transition-all duration-300 hover:border-brand-gold/50 hover:shadow-editorial-hover">
            <h3 className="border-b border-brand-gold/25 pb-3 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-bleuProvence-goldAccessible">
              Hours
            </h3>
            <p className="flex items-start gap-2.5 text-[15px] leading-relaxed text-brand-navy/85">
              <Clock
                className="mt-1 h-4 w-4 flex-shrink-0 text-brand-gold"
                aria-hidden="true"
              />
              <span>
                Sunday – Thursday: 5pm – 9pm
                <br />
                Friday – Saturday: 5pm – 10pm
              </span>
            </p>
            <p className="pl-[26px] text-sm leading-relaxed text-brand-navy/65">
              Monday closures during summer season
            </p>
          </div>
          <div className="space-y-4 rounded-2xl border border-brand-gold/25 bg-white/85 p-7 shadow-editorial transition-all duration-300 hover:border-brand-gold/50 hover:shadow-editorial-hover">
            <h3 className="border-b border-brand-gold/25 pb-3 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-bleuProvence-goldAccessible">
              Contact
            </h3>
            <a
              href={`tel:${CONTACT_INFO.phoneRaw}`}
              className="flex items-center gap-2.5 text-[15px] text-brand-navy/85 transition-colors hover:text-bleuProvence-goldAccessible"
              onClick={() => trackEvent("home_reservation_click_contact_phone")}
            >
              <Phone
                className="h-4 w-4 flex-shrink-0 text-brand-gold"
                aria-hidden="true"
              />
              <span>{CONTACT_INFO.phoneFormatted}</span>
            </a>
            <a
              href="mailto:bleuprovencenaples@hotmail.com"
              className="flex items-start gap-2.5 text-[14.5px] text-brand-navy/85 transition-colors hover:text-bleuProvence-goldAccessible"
              onClick={() => trackEvent("home_reservation_click_contact_email")}
            >
              <Mail
                className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-gold"
                aria-hidden="true"
              />
              <span className="break-words">{CONTACT_INFO.email}</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
