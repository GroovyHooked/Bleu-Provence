import { useState } from "preact/compat";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";
import { usePrefetch } from "@/hooks/usePrefetch";
import { CONTACT_INFO } from "@/constants/contact";
import { XLogo } from "../ui/XSvg";
import { Linkedin } from "../ui/LinkedinSvg";
import { Facebook } from "../ui/FacebookSvg";
import { Instagram } from "../ui/InstagramSvg";
export const Footer = () => {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState("");
  const { prefetchRoute } = usePrefetch();

  // Fonction pour déterminer si un href nécessite un prefetch
  const getRouteNameForPrefetch = (href: string): string | null => {
    const routeMap: Record<string, string> = {
      '/menu': 'Menu',
      '/giftcard': 'GiftCard',
      '/farm': 'Farm',
      '/spaces': 'Spaces',
      '/newsletter': 'Newsletter',
    };
    return routeMap[href] || null;
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (userEmail) {
      navigate(`/newsletter?email=${encodeURIComponent(userEmail)}`);
    }
  };

  return (
    <footer className="bg-brand-navy text-brand-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-11">
          {/* Brand Section */}
          <div className="space-y-4 col-span-1 lg:col-span-3">
            <p className="font-display text-2xl tracking-wide">Bleu Provence</p>
            <p className="text-sm text-brand-cream/80">
              Cariot Family · Since 1999
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/bleuprovencenaples"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-brand-gold transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a
                href="https://www.instagram.com/bleuprovencenaples"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-brand-gold transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://x.com/BleuProvenceUS"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-brand-gold transition-colors"
                aria-label="X (Twitter)"
              >
                <XLogo className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/company/bleu-provence/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-brand-gold transition-colors"
                aria-label="Linkedin"
              >
                <Linkedin className="h-[25px] w-[25px]" />
              </a>
            </div>
          </div>

          {/* Navigation Section */}
          <div className="space-y-4 col-span-1 lg:col-span-2">
            <h3 className="font-display text-lg tracking-wide">Navigation</h3>
            <nav className="space-y-2 text-sm">
              <Link
                to="/"
                className="block text-brand-cream/80 hover:text-brand-gold transition-colors"
              >
                Home
              </Link>
              <Link
                to="/menu"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch('/menu');
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block text-brand-cream/80 hover:text-brand-gold transition-colors"
              >
                Menu
              </Link>
              <Link
                to="/farm"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch('/farm');
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block text-brand-cream/80 hover:text-brand-gold transition-colors"
              >
                Farm
              </Link>
              <Link
                to="/giftcard"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch('/giftcard');
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block text-brand-cream/80 hover:text-brand-gold transition-colors"
              >
                Giftcard
              </Link>
              <Link
                to="/spaces"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch('/spaces');
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block text-brand-cream/80 hover:text-brand-gold transition-colors"
              >
                Spaces
              </Link>
              <Link
                to="/newsletter"
                onMouseEnter={() => {
                  const routeName = getRouteNameForPrefetch('/newsletter');
                  if (routeName) prefetchRoute(routeName);
                }}
                className="block text-brand-cream/80 hover:text-brand-gold transition-colors"
              >
                Newsletter
              </Link>
            </nav>
          </div>

          {/* Contact Section */}
          <div className="space-y-4 col-span-1 lg:col-span-3">
            <h3 className="font-display text-lg tracking-wide">Contact</h3>
            <div className="space-y-2 text-sm text-brand-cream/80">
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-center gap-2 text-header hover:text-brand-gold transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />{" "}
                {CONTACT_INFO.phoneFormatted}
              </a>
              <a
                href="mailto:bleuprovencenaples@hotmail.com"
                className="flex items-center gap-2 text-header break-all hover:text-brand-gold transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.location.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-header break-all hover:text-brand-gold transition-colors"
              >
                <MapPin className="mt-1 h-4 w-4" aria-hidden="true" />
                {CONTACT_INFO.location.address}
              </a>
              <p className="flex items-start gap-2">
                <Clock className="mt-1 h-4 w-4" aria-hidden="true" />
                Sunday – Thursday : 5pm – 9pm <br />
                Friday – Saturday : 5pm – 10pm
              </p>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-4 col-span-1 lg:col-span-3">
            <h3 className="font-display text-lg tracking-wide">Newsletter</h3>
            <p className="text-sm text-brand-cream/80">
              Subscribe to receive updates and special offers
            </p>
            <form className="space-y-2" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => {
                  setUserEmail((e.target as HTMLInputElement).value);
                }}
                placeholder="Your email address"
                className="w-full rounded-md border border-brand-beige/30 bg-brand-navy/50 px-3 py-2 text-sm text-brand-cream placeholder-brand-cream/50 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                required
              />
              <button
                type="submit"
                className="w-full rounded-md bg-brand-gold px-4 py-2 text-sm font-medium text-brand-navy hover:bg-brand-gold/90 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-sm text-brand-cream/60">
        © {new Date().getFullYear()} Bleu Provence. All rights reserved.
      </div>
    </footer>
  );
};
