import { Mail, MapPin, Phone } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-brand-beige/40 bg-brand-navy text-brand-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-display text-xl tracking-wide">Bleu Provence</p>
          <p className="mt-1 text-sm text-brand-cream/80">
            Famille Cariot · Depuis 1999
          </p>
        </div>
        <div className="grid gap-3 text-sm text-brand-cream/80">
          <a
            href="tel:+33493760000"
            className="flex items-center gap-2 hover:text-brand-gold"
          >
            <Phone className="h-4 w-4" aria-hidden="true" /> +33 (0)4 93 76 00
            00
          </a>
          <a
            href="mailto:reservation@bleuprovencenice.fr"
            className="flex items-center gap-2 hover:text-brand-gold"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />{" "}
            reservation@bleuprovencenice.fr
          </a>
          <p className="flex items-start gap-2">
            <MapPin className="mt-1 h-4 w-4" aria-hidden="true" />
            11 Rue Princesse Alice, 06300 Nice, France
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-brand-cream/60">
        © {new Date().getFullYear()} Bleu Provence. Tous droits réservés.
      </div>
    </footer>
  );
};
