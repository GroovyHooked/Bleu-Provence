import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { CONSTANT_CONTACT_LINK } from "@/constants/contact";
import { useUmami } from "@/hooks/useUmami";
import newsLetterPopupImg from "@/assets/images/newsletter/team.jpg";
import newsLetterPopupImgWebp from "@/assets/images/newsletter/team.webp";

interface NewsletterPopupProps {
  onClose: () => void;
}

export default function NewsletterPopup({ onClose }: NewsletterPopupProps) {
  const { trackEvent } = useUmami();
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm animate-in fade-in-0 duration-300"
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-8">
        <div className="bg-brand-cream/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-brand-gold/30 max-w-sm w-full max-h-[85vh] overflow-hidden animate-in fade-in zoom-in-95 duration-500 scale-100 opacity-100">
          <div className="relative p-6 md:p-8">
            {/* Close button */}
            <button
              onClick={() => {
                trackEvent("ui_newsletter_popup_close_click");
                onClose();
              }}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-brand-navy/85 backdrop-blur-sm border border-brand-gold/40 flex items-center justify-center text-brand-cream hover:text-brand-gold hover:border-brand-gold transition-all duration-200 text-lg font-medium"
              aria-label="Close newsletter popup"
            >
              ×
            </button>

            {/* Background image */}
            <div className="relative mb-6">
              <ImageOptimized
                src={newsLetterPopupImgWebp}
                fallbackSrc={newsLetterPopupImg}
                alt="Bleu Provence team"
                title="Bleu Provence Team"
                className="w-full h-36 md:h-40 object-cover rounded-xl shadow-editorial"
                width={500}
                height={200}
              />
            </div>

            {/* Content */}
            <div className="text-center space-y-3">
              <p className="font-architects text-xs font-semibold uppercase tracking-[0.24em] text-bleuProvence-subtitle">
                From Our Table to Yours
              </p>
              <h2 className="font-display text-2xl md:text-[26px] font-medium text-brand-navy leading-snug">
                Don't leave without our Provençal secrets!
              </h2>
              <p className="text-brand-navy/75 text-[15px] leading-relaxed max-w-xs mx-auto">
                Receive our exclusive offers, authentic recipes, and invitations
                to unique events at Bleu Provence.
              </p>
            </div>

            {/* CTA Button */}
            <div className="mt-7">
              <a
                href={CONSTANT_CONTACT_LINK}
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("ui_newsletter_popup_subscribe_click", {
                    href: CONSTANT_CONTACT_LINK,
                  })
                }
                className="block w-full bg-brand-navy text-brand-cream border border-brand-gold/40 text-center font-medium tracking-[0.04em] text-base py-3.5 px-6 rounded-full shadow-md hover:bg-brand-header hover:border-brand-header hover:text-white hover:-translate-y-0.5 transition-all duration-300"
              >
                Sign up for free
              </a>
            </div>

            {/* Subtle note */}
            <p className="mt-4 text-xs tracking-wide text-brand-navy/55 text-center">
              No spam, a promise from Provence!
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
