import { Share, PlusSquare, X } from "lucide-react";
import { useWhichBrowser } from "@/hooks/useBrowserContext";
import { useUmami } from "@/hooks/useUmami";

interface PWAInstallModalProps {
  onClose: () => void;
}

export const PWAInstallModal = ({ onClose }: PWAInstallModalProps) => {
  const { isMobileApple } = useWhichBrowser();
  const { trackEvent } = useUmami();
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm animate-in fade-in-0 duration-300"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
        <div 
          className="bg-brand-navy border border-brand-gold/20 rounded-xl shadow-2xl max-w-sm w-full overflow-hidden animate-in fade-in zoom-in-95 duration-300 relative"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={() => {
              trackEvent("ui_pwa_modal_close_click");
              onClose();
            }}
            className="absolute top-4 right-4 text-brand-cream/60 hover:text-brand-gold transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          <div className="p-6 md:p-8 space-y-6">
            <div className="text-center space-y-2">
              <h3 className="font-display text-xl text-brand-gold">
                Install Bleu Provence
              </h3>
              <p className="text-brand-cream/80 text-sm">
                Install our app on your {isMobileApple ? "iPhone/iPad" : "Mac"} for a better experience.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="p-2 bg-white/10 rounded-full shrink-0">
                  <Share className="h-5 w-5 text-brand-gold" />
                </div>
                <div>
                  <p className="text-brand-cream text-sm font-medium">Step 1</p>
                  <p className="text-brand-cream/70 text-sm">
                    {isMobileApple ? "Tap the" : "Click the"} <span className="text-brand-gold">Share</span> button {isMobileApple ? "in your browser menu bar" : "at the top right of your browser"}.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 rounded-lg bg-white/5 border border-white/10">
                <div className="p-2 bg-white/10 rounded-full shrink-0">
                  <PlusSquare className="h-5 w-5 text-brand-gold" />
                </div>
                <div>
                  <p className="text-brand-cream text-sm font-medium">Step 2</p>
                  <p className="text-brand-cream/70 text-sm">
                    {isMobileApple ? "Scroll down and select" : "Select"} <span className="text-brand-gold">{isMobileApple ? "Add to Home Screen" : "Add to Dock"}</span>.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                trackEvent("ui_pwa_modal_got_it_click");
                onClose();
              }}
              className="w-full bg-brand-gold text-brand-navy font-medium py-3 rounded-lg hover:bg-brand-gold/90 transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
