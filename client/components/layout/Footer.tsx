import { Link } from "react-router-dom";
import { useWhichBrowser } from "@/hooks/useBrowserContext";
import { usePrefetch } from "@/hooks/usePrefetch";
import { useUmami } from "@/hooks/useUmami";
import { Mail, MapPin, Newspaper, Phone, Clock, Star, ExternalLink } from "lucide-react";
import { useEffect, useState } from "preact/hooks";
import { CONTACT_INFO, CONSTANT_CONTACT_LINK } from "@/constants/contact";
import { XLogo } from "../ui/XSvg";
import { Linkedin } from "../ui/LinkedinSvg";
import { Facebook } from "../ui/FacebookSvg";
import { Instagram } from "../ui/InstagramSvg";

export const Footer = () => {
  const { prefetchRoute } = usePrefetch();
  const { trackEvent } = useUmami();

  const {
    isAppleSafari,
    isStandalone,
    isFirefoxDesktop,
    isBraveDesktop,
    isInAppBrowser,
  } = useWhichBrowser();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showIOSModal, setShowIOSModal] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handler as any);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler as any);
    };
  }, []);

  // Fonction pour déterminer si un href nécessite un prefetch
  const getRouteNameForPrefetch = (href: string): string | null => {
    const routeMap: Record<string, string> = {
      "/menu": "Menu",
      "/giftcard": "GiftCard",
      "/farm": "Farm",
      "/spaces": "Spaces",
      // "/newsletter": "Newsletter",
    };
    return routeMap[href] || null;
  };

  return (
    <footer className="bg-brand-navy text-brand-cream min-h-[400px] md:min-h-[300px]">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-11">
          {/* Brand Section */}
          <div className="space-y-4 col-span-1 lg:col-span-3">
            <div className="flex flex-col justify-between h-full gap-8">
              <div className="space-y-4">
                <p className="font-display text-2xl tracking-wide">
                  Bleu Provence
                </p>
                <p className="text-base text-brand-cream/80">
                  Cariot Family · Since 1999
                </p>
                <div className="flex space-x-4">
                  <a
                    href="https://www.facebook.com/bleuprovencenaples"
                    rel="noopener noreferrer"
                    className="text-white hover:text-brand-gold transition-colors"
                    aria-label="Visit our Facebook page (external site)"
                    onClick={() =>
                      trackEvent("ui_footer_click_social", {
                        platform: "Facebook",
                      })
                    }
                  >
                    <Facebook className="h-6 w-6" />
                  </a>
                  <a
                    href="https://www.instagram.com/bleuprovencenaples"
                    rel="noopener noreferrer"
                    className="text-white hover:text-brand-gold transition-colors"
                    aria-label="Visit our Instagram page (external site)"
                    onClick={() =>
                      trackEvent("ui_footer_click_social", {
                        platform: "Instagram",
                      })
                    }
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a
                    href="https://x.com/BleuProvenceUS"
                    rel="noopener noreferrer"
                    className="text-white hover:text-brand-gold transition-colors"
                    aria-label="Visit our X profile (external site)"
                    onClick={() =>
                      trackEvent("ui_footer_click_social", { platform: "X" })
                    }
                  >
                    <XLogo className="h-6 w-6" />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/bleu-provence/posts/?feedView=all"
                    rel="noopener noreferrer"
                    className="text-white hover:text-brand-gold transition-colors"
                    aria-label="Visit our LinkedIn page (external site)"
                    onClick={() =>
                      trackEvent("ui_footer_click_social", {
                        platform: "Linkedin",
                      })
                    }
                  >
                    <Linkedin className="h-[25px] w-[25px]" />
                  </a>
                </div>
              </div>
              <div className="rating-section flex flex-col items-start gap-3 bg-brand-navy/30 rounded-xl">
                <div className="flex items-center gap-2 bg-brand-gold/20 px-4 py-2 rounded-full text-sm font-medium">
                  <Star className="h-4 w-4 fill-brand-gold text-brand-gold" />
                  <span className="text-brand-cream/90">4.6</span>
                  <span className="text-brand-cream/70 text-xs ml-1">
                    {" "}
                    (698 reviews)
                  </span>
                </div>
                <a
                  href="https://g.page/bleuprovencenaples"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-header hover:text-brand-gold transition-colors flex items-center gap-1 group pl-2"
                >
                  View on Google
                  <ExternalLink className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Section */}
          <div className="space-y-4 col-span-1 lg:col-span-2">
            <h3 className="font-display text-lg tracking-wide">Navigation</h3>
            <nav className="space-y-2 text-base">
              <Link
                to="/"
                className="block w-12 text-brand-cream/80 md:hover:text-brand-gold transition-colors"
                onClick={() => trackEvent("ui_footer_click_nav_home")}
              >
                Home
              </Link>
              <Link
                to="/menu"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/menu");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block w-12 text-brand-cream/80 md:hover:text-brand-gold transition-colors"
              >
                Menu
              </Link>
              <Link
                to="/farm"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/farm");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block w-12 text-brand-cream/80 md:hover:text-brand-gold transition-colors"
              >
                Farm
              </Link>
              <Link
                to="/giftcard"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/giftcard");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block w-12 text-brand-cream/80 md:hover:text-brand-gold transition-colors"
              >
                Giftcard
              </Link>
              <Link
                to="/spaces"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/spaces");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block w-12 text-brand-cream/80 md:hover:text-brand-gold transition-colors"
              >
                Spaces
              </Link>
              <Link
                to="/recipes"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/recipes");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block w-12 text-brand-cream/80 md:hover:text-brand-gold transition-colors"
              >
                Recipes
              </Link>
              <Link
                to="/blog"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/blog");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block w-28 text-brand-cream/80 md:hover:text-brand-gold transition-colors"
              >
                News & Events
              </Link>
              <a
                href={CONSTANT_CONTACT_LINK}
                rel="noopener noreferrer"
                className="block w-12 text-brand-cream/80 md:hover:text-brand-gold transition-colors"
              >
                Newsletter
              </a>
            </nav>
          </div>

          {/* Contact Section */}
          <div className="space-y-4 col-span-1 lg:col-span-3">
            <h3 className="font-display text-lg tracking-wide">Contact</h3>
            <div className="space-y-2 text-base text-brand-cream/80">
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-center gap-2 text-header hover:text-brand-gold transition-colors"
                onClick={() => trackEvent("ui_footer_click_contact_phone")}
              >
                <Phone
                  className="h-4 w-4 text-brand-cream"
                  aria-hidden="true"
                />{" "}
                {CONTACT_INFO.phoneFormatted}
              </a>
              <a
                href="mailto:bleuprovencenaples@hotmail.com"
                className="flex items-center gap-2 text-header break-all hover:text-brand-gold transition-colors"
                onClick={() => trackEvent("ui_footer_click_contact_email")}
              >
                <Mail className="h-4 w-4 text-brand-cream" aria-hidden="true" />
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.location.mapLink}
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-header break-all hover:text-brand-gold transition-colors"
                onClick={() => trackEvent("ui_footer_click_contact_map")}
              >
                <MapPin
                  className="mt-1 h-4 w-4 text-brand-cream"
                  aria-hidden="true"
                />
                {CONTACT_INFO.location.address}
              </a>
              <p className="flex items-start gap-2">
                <Clock
                  className="mt-1 h-4 w-4 text-brand-cream"
                  aria-hidden="true"
                />
                Sunday – Thursday : 5pm – 9pm <br />
                Friday – Saturday : 5pm – 10pm
              </p>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-4 col-span-1 lg:col-span-3">
            <h3 className="font-display text-lg tracking-wide">Newsletter</h3>
            <p className="text-base text-brand-cream/80">
              Be the first to know about our seasonal menus, exclusive wine
              releases, special events, and limited-time offers. Our newsletter
              brings the taste of Provence directly to your inbox.
            </p>
            <a
              href={CONSTANT_CONTACT_LINK}
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-base text-header break-all hover:text-brand-gold transition-colors"
              onClick={() => trackEvent("ui_footer_click_newsletter")}
            >
              <Newspaper
                className="h-4 w-4 text-brand-cream"
                aria-hidden="true"
              />
              Subscribe
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-brand-cream/60">
        © {new Date().getFullYear()} Bleu Provence. All rights reserved.
      </div>
    </footer>
  );
};
