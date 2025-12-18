import {
  SquareArrowOutUpRight,
  CircleParking,
  MapPin,
  Clock,
  Phone,
  Mail,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { buttonPrimary, buttonSecondary } from "@/constants/buttonStyles";
import { CONTACT_INFO, RESY_LINK, WINE_LIST_LINK } from "@/constants/contact";
import { useUmami } from "@/hooks/useUmami";

export default function Reservation() {
  const { trackEvent } = useUmami();
  return (
    <section id="reservation" className="bg-brand-cream/70 py-24">
      <div className="mx-auto max-w-5xl px-4 text-center md:px-8">
        <Reveal className="mx-auto flex max-w-2xl flex-col gap-4">
          <p className="font-architects inline-flex items-center gap-2 self-center text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
            Reservation
          </p>
          <h2 className="text-3xl text-brand-navy md:text-4xl">
            Ready to Experience Bleu Provence?
          </h2>
          <p className="text-base leading-relaxed text-brand-navy/80">
            Reserve your table to savor farm-to-table Provence cuisine, or
            explore our cellar of terroir wines to elevate every celebration. We
            look forward to welcoming you in the heart of Naples.
          </p>
        </Reveal>
        <Reveal className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={RESY_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('home_reservation_click_book_table')}
            className={buttonPrimary}
          >
            Book a Table
            <SquareArrowOutUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={WINE_LIST_LINK}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('home_reservation_click_wines_list')}
            className={cn(buttonSecondary, "text-brand-navy border-brand-gold")}
          >
            Explore Our Wines
            <SquareArrowOutUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal className="mt-12 grid gap-8 text-left sm:grid-cols-3">
          <div className="space-y-3 rounded-3xl border border-brand-gold/30 bg-white/70 p-6 shadow-md">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
              Visit
            </h3>
            <a
              className="flex items-start gap-2 text-sm text-brand-navy/80"
              href={CONTACT_INFO.location.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('home_reservation_click_contact_map')}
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
          <div className="space-y-3 rounded-3xl border border-brand-gold/30 bg-white/70 p-6 shadow-md">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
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
          <div className="space-y-3 rounded-3xl border border-brand-gold/30 bg-white/70 p-6 shadow-md">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
              Contact
            </h3>
            <a
              href={`tel:${CONTACT_INFO.phoneRaw}`}
              className="flex items-center gap-2 text-sm text-brand-navy/80 transition hover:text-brand-gold"
              onClick={() => trackEvent('home_reservation_click_contact_phone')}
            >
              <Phone className="h-5 w-5 text-brand-gold" aria-hidden="true" />{" "}
              {CONTACT_INFO.phoneFormatted}
            </a>
            <a
              href="mailto:bleuprovencenaples@hotmail.com"
              className="flex items-start gap-2 text-sm text-brand-navy/80 transition hover:text-brand-gold"
              onClick={() => trackEvent('home_reservation_click_contact_email')}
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
  );
};
