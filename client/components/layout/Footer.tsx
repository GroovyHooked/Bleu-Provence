import { Link } from "react-router-dom";
import { usePrefetch } from "@/hooks/usePrefetch";
import { useUmami } from "@/hooks/useUmami";
import { Mail, MapPin, Newspaper, Phone, Clock } from "lucide-react";
import { CONTACT_INFO, BUSINESS_HOURS, CONSTANT_CONTACT_LINK } from "@/constants/contact";
import { XLogo } from "../ui/XSvg";
import { Linkedin } from "../ui/LinkedinSvg";
import { Facebook } from "../ui/FacebookSvg";
import { Instagram } from "../ui/InstagramSvg";

export const Footer = () => {
  const { prefetchRoute } = usePrefetch();
  const { trackEvent } = useUmami();

  // Function to determine whether an href requires prefetching
  const getRouteNameForPrefetch = (href: string): string | null => {
    const routeMap: Record<string, string> = {
      "/menu": "Menu",
      "/wine": "Wine",
      "/giftcard": "GiftCard",
      "/farm": "Farm",
      "/spaces": "Spaces",
      "/blog": "Blog",
      "/recipes": "Recipes",
      "/faq": "Faq",
    };
    return routeMap[href] || null;
  };

  return (
    <footer className="border-t border-brand-gold/25 bg-brand-navy text-brand-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Section */}
          <div className="space-y-5 lg:col-span-4">
            <div className="space-y-2">
              <p className="font-display text-2xl font-medium tracking-wide text-brand-cream">
                Bleu Provence
              </p>
              <p className="text-xs uppercase tracking-[0.22em] text-brand-gold/90">
                Cariot Family · Since 1999
              </p>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/bleuprovencenaples"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-brand-cream/90 transition-all duration-200 hover:border-brand-gold hover:bg-brand-gold/10 hover:text-brand-gold"
                aria-label="Visit our Facebook page (external site)"
                onClick={() =>
                  trackEvent("ui_footer_click_social", {
                    platform: "Facebook",
                  })
                }
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/bleuprovencenaples"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-brand-cream/90 transition-all duration-200 hover:border-brand-gold hover:bg-brand-gold/10 hover:text-brand-gold"
                aria-label="Visit our Instagram page (external site)"
                onClick={() =>
                  trackEvent("ui_footer_click_social", {
                    platform: "Instagram",
                  })
                }
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://x.com/BleuProvenceUS"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-brand-cream/90 transition-all duration-200 hover:border-brand-gold hover:bg-brand-gold/10 hover:text-brand-gold"
                aria-label="Visit our X profile (external site)"
                onClick={() =>
                  trackEvent("ui_footer_click_social", { platform: "X" })
                }
              >
                <XLogo className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/bleu-provence/posts/?feedView=all"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-brand-cream/90 transition-all duration-200 hover:border-brand-gold hover:bg-brand-gold/10 hover:text-brand-gold"
                aria-label="Visit our LinkedIn page (external site)"
                onClick={() =>
                  trackEvent("ui_footer_click_social", {
                    platform: "Linkedin",
                  })
                }
              >
                <Linkedin className="h-[18px] w-[18px]" />
              </a>
            </div>

            <div className="space-y-2 border-t border-white/10 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                Dress Code
              </p>
              <p className="text-sm leading-relaxed text-brand-cream/75">
                Bleu Provence embraces a refined, business casual ambiance. We
                kindly ask our guests to avoid t-shirts, athletic shoes,
                flip-flops, caps, shorts, or torn/faded denim — a gesture of
                respect for the elegant experience we offer.
              </p>
            </div>
          </div>

          {/* Navigation Section */}
          <div className="space-y-4 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Navigation
            </p>
            <nav className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-[15px]">
              <Link
                to="/"
                className="text-brand-cream/80 transition-colors hover:text-brand-gold"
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
                className="text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                Menu
              </Link>
              <Link
                to="/wine"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/wine");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="text-brand-cream/80 transition-colors hover:text-brand-gold"
                onClick={() => trackEvent("ui_footer_click_nav_wine")}
              >
                Wine
              </Link>
              <Link
                to="/farm"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/farm");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                Farm
              </Link>
              <Link
                to="/giftcard"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/giftcard");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                Gift Card
              </Link>
              <Link
                to="/spaces"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/spaces");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                Spaces
              </Link>
              <Link
                to="/recipes"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/recipes");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                Recipes
              </Link>
              <Link
                to="/blog"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/blog");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="whitespace-nowrap text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                News &amp; Events
              </Link>
              <Link
                to="/faq"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/faq");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="text-brand-cream/80 transition-colors hover:text-brand-gold"
                onClick={() => trackEvent("ui_footer_click_nav_faq")}
              >
                FAQ
              </Link>
              <a
                href={CONSTANT_CONTACT_LINK}
                rel="noopener noreferrer"
                className="text-brand-cream/80 transition-colors hover:text-brand-gold"
              >
                Newsletter
              </a>
            </nav>
          </div>

          {/* Contact Section */}
          <div className="space-y-4 lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Contact &amp; Hours
            </p>
            <div className="space-y-3 text-[15px] text-brand-cream/80">
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-center gap-2.5 text-brand-cream/90 transition-colors hover:text-brand-gold"
                onClick={() => trackEvent("ui_footer_click_contact_phone")}
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-brand-gold"
                  aria-hidden="true"
                />
                <span>{CONTACT_INFO.phoneFormatted}</span>
              </a>
              <a
                href="mailto:bleuprovencenaples@hotmail.com"
                className="flex items-center gap-2.5 text-brand-cream/90 transition-colors hover:text-brand-gold"
                onClick={() => trackEvent("ui_footer_click_contact_email")}
              >
                <Mail
                  className="h-4 w-4 shrink-0 text-brand-gold"
                  aria-hidden="true"
                />
                <span className="break-words">{CONTACT_INFO.email}</span>
              </a>
              <a
                href={CONTACT_INFO.location.mapLink}
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-brand-cream/90 transition-colors hover:text-brand-gold"
                onClick={() => trackEvent("ui_footer_click_contact_map")}
              >
                <MapPin
                  className="mt-1 h-4 w-4 shrink-0 text-brand-gold"
                  aria-hidden="true"
                />
                <span>{CONTACT_INFO.location.address}</span>
              </a>
              <p className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-cream/75 pt-1">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold"
                  aria-hidden="true"
                />
                <span>
                  {BUSINESS_HOURS.weekdayLabel}
                  <br />
                  {BUSINESS_HOURS.weekendLabel}
                  <br />
                  <span className="text-xs text-brand-cream/60">
                    {BUSINESS_HOURS.shortSeasonalNote}
                  </span>
                </span>
              </p>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-4 lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              Newsletter
            </p>
            <p className="text-sm leading-relaxed text-brand-cream/75">
              Seasonal menus, exclusive wine releases, and special events from
              Provence to your inbox.
            </p>
            <a
              href={CONSTANT_CONTACT_LINK}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand-gold/60 px-4 py-2 text-sm font-medium text-brand-cream transition-all duration-200 hover:border-brand-gold hover:bg-brand-gold/15 hover:text-brand-gold"
              onClick={() => trackEvent("ui_footer_click_newsletter")}
            >
              <Newspaper className="h-4 w-4 text-brand-gold" aria-hidden="true" />
              <span>Subscribe</span>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs tracking-wide text-brand-cream/55">
        © {new Date().getFullYear()} Bleu Provence · Crayton Cove, Old Naples, FL. All rights reserved.
      </div>
    </footer>
  );
};
