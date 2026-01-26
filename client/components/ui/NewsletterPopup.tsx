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
        <div className="bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-white/50 max-w-sm w-full max-h-[85vh] overflow-hidden animate-in fade-in zoom-in-95 duration-500 scale-100 opacity-100">
          <div className="relative p-6 md:p-8 mt-8">
            {/* Close button */}
            <button
              onClick={() => {
                trackEvent("ui_newsletter_popup_close_click");
                onClose();
              }}
              className="absolute -top-6 right-2 z-10 w-10 h-10 rounded-full bg-brand-header backdrop-blur-sm border border-white hover:border-brand-header flex items-center justify-center text-brand-cream hover:text-brand-navy hover:bg-white hover:shadow-md transition-all duration-200 text-xl font-bold"
              aria-label="Fermer"
            >
              ×
            </button>

            {/* Background image */}
            <div className="relative mb-6 -mt-4 md:-mt-6">
              <ImageOptimized
                src={newsLetterPopupImgWebp}
                fallbackSrc={newsLetterPopupImg}
                alt="Bleu Provence team"
                title="Bleu Provence Team"
                className="w-full h-32 md:h-40 object-cover rounded-xl shadow-lg"
                width={500}
                height={200}
              />
            </div>

            {/* Content */}
            <div className="text-center space-y-4">
              <h2 className="font-display text-2xl md:text-3xl font-black text-brand-navy leading-tight">
                Don't leave without our Provençal secrets!{" "}
              </h2>
              <p className="text-gray-700 text-base md:text-base leading-relaxed max-w-xs mx-auto">
                Receive our exclusive offers, authentic recipes, and invitations
                to unique events at Bleu Provence.
              </p>
            </div>

            {/* CTA Button */}
            <div className="mt-8">
              <a
                href={CONSTANT_CONTACT_LINK}
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("ui_newsletter_popup_subscribe_click", {
                    href: CONSTANT_CONTACT_LINK,
                  })
                }
                className="block w-full bg-brand-header text-white text-center font-semibold text-lg py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 transform"
              >
                Sign up for free
              </a>
            </div>

            {/* Subtle note */}
            <p className="mt-4 text-sm text-gray-500 text-center">
              No spam, a promise from Provence!
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
