import { Link } from "react-router-dom";
import { usePrefetch } from "@/hooks/usePrefetch";
import { useUmami } from "@/hooks/useUmami";
import { Mail, MapPin, Newspaper, Phone, Clock } from "lucide-react";
import { CONTACT_INFO, CONSTANT_CONTACT_LINK } from "@/constants/contact";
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
                <div className="space-y-2 pt-4">
                  <p className="font-display text-lg tracking-wide">Dress Code</p>
                  <p className="text-sm text-brand-cream/80 leading-relaxed">
                    Bleu Provence embraces a refined, business casual ambiance. We kindly ask our guests to avoid t-shirts, athletic shoes, flip-flops, caps, shorts, or torn/faded denim — a gesture of respect for the elegant experience we offer.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Section */}
          <div className="space-y-4 col-span-1 lg:col-span-2">
            <p className="font-display text-lg tracking-wide">Navigation</p>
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
                to="/wine"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/wine");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block w-12 text-brand-cream/80 md:hover:text-brand-gold transition-colors"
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
              <Link
                to="/faq"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch("/faq");
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block w-12 text-brand-cream/80 md:hover:text-brand-gold transition-colors"
                onClick={() => trackEvent("ui_footer_click_nav_faq")}
              >
                FAQ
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
            <p className="font-display text-lg tracking-wide">Contact</p>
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
                Friday – Saturday : 5pm – 10pm <br />
              </p>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-4 col-span-1 lg:col-span-3">
            <p className="font-display text-lg tracking-wide">Newsletter</p>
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
