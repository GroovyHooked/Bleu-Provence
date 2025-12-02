import { useMemo, useState, useEffect } from "preact/compat";
import { useSearchParams } from "react-router-dom";
import { Mail, Phone, CheckCircle2, Loader2 } from "lucide-react";
import { CONTACT_INFO } from "@/constants/contact";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { useWhichDevice } from "@/hooks/use-mobile";
import { useDocumentHead } from "@/hooks/useDocumentHead";
import { buttonPrimary } from "@/constants/buttonStyles";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { background } from "@/constants/background";
import { Input } from "@/components/ui/input";
import { useUmami } from "@/hooks/useUmami";
import wineRoom from "@/assets/images/spaces/wine-room.jpg";
import wineRoomWebp from "@/assets/images/spaces/wine-room.webp";
import wineRoom480 from "@/assets/images/spaces/wine-room-480.jpg";
import wineRoomWebp480 from "@/assets/images/spaces/wine-room-480.webp";
import wineRoom768 from "@/assets/images/spaces/wine-room-768.jpg";
import wineRoomWebp768 from "@/assets/images/spaces/wine-room-768.webp";
import wineRoom1024 from "@/assets/images/spaces/wine-room-1024.jpg";
import wineRoomWebp1024 from "@/assets/images/spaces/wine-room-1024.webp";
import wineRoom1440 from "@/assets/images/spaces/wine-room-1440.jpg";
import wineRoomWebp1440 from "@/assets/images/spaces/wine-room-1440.webp";
import wineRoom1920 from "@/assets/images/spaces/wine-room-1920.jpg";
import wineRoomWebp1920 from "@/assets/images/spaces/wine-room-1920.webp";
import backgroundJpg from "../assets/images/newsletter/Background.jpg";
import backgroundWebp from "../assets/images/newsletter/Background.webp";

// Interface for newsletter form data
interface NewsletterFormData {
  email: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
}

// Server error response interface
interface ServerErrorResponse {
  error?: string;
}

// Type for the background style returned by background()
type BackgroundStyle = React.CSSProperties;

export default function Newsletter() {
  const deviceType = useWhichDevice();
  const [searchParams] = useSearchParams();
  const { trackEvent } = useUmami();

  const [email1, setEmail1] = useState<string>("");
  const [email2, setEmail2] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const emailFromUrl = searchParams.get("email");
    if (emailFromUrl) {
      setEmail1(decodeURIComponent(emailFromUrl));
      const el = deviceType.isMobile
        ? document.getElementById("newsletter-form")
        : document.getElementById("newsletter-form-section");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [searchParams, deviceType.isMobile]);

  useDocumentHead({
    title: "Newsletter | Bleu Provence | Stay Updated",
    description:
      "Sign up for our newsletter to receive the latest news, special offers, and information about Bleu Provence French restaurant and Bleu Provence Fine Wines retail store.",
    keywords:
      "Bleu Provence newsletter, restaurant updates, wine specials, French cuisine news, Naples FL dining",
    canonical: "/newsletter"
  });

  const backgroundStyle = useMemo<BackgroundStyle>(
    () =>
      background(
        !deviceType.isMobile,
        backgroundWebp,
        backgroundJpg,
        deviceType,
      ),
    [deviceType, backgroundWebp, backgroundJpg],
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Validate email match
    if (email1 !== email2) {
      setError("Email addresses do not match");
      setIsSubmitting(false);
      return;
    }

    try {
      const formData: NewsletterFormData = {
        email: email1,
        ...(firstName && { firstName }),
        ...(lastName && { lastName }),
        ...(phone && { phone }),
      };

      const response = await fetch(
        "https://bleu-provence-backend.vercel.app/api/newsletter",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      if (!response.ok) {
        const errorData: ServerErrorResponse = await response.json();
        throw new Error(errorData.error || "Failed to subscribe");
      }

      setIsSubmitted(true);
      trackEvent('newsletter_submit_success');
    } catch (err) {
      // Display the specific error message returned by the server
      const errorMessage =
        err instanceof Error
          ? err.message
          : "An error occurred while subscribing";
      setError(errorMessage);
      trackEvent('newsletter_submit_error', { error: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageLayout>
        {/* Hero Section */}
        <section
          id="newsletter-hero"
          className="scroll-mt-[75px] relative flex min-h-[100vh] items-center justify-center overflow-hidden pb-8 pt-8 md:pb-0 md:pt-0"
        >
          <div className="absolute inset-0">
            <ImageOptimized
              src={wineRoomWebp1024} // Passe la version WebP par défaut (pour la première <source>)
              srcSet={`${wineRoomWebp480} 480w, ${wineRoomWebp768} 768w, ${wineRoomWebp1024} 1024w, ${wineRoomWebp1440} 1440w, ${wineRoomWebp1920} 1920w, ${wineRoomWebp} 2500w`}
              fallbackSrc={wineRoom1024} // Passe la version JPG par défaut (pour l'<img> de repli)
              srcSetFallback={`${wineRoom480} 480w, ${wineRoom768} 768w, ${wineRoom1024} 1024w, ${wineRoom1440} 1440w, ${wineRoom1920} 1920w, ${wineRoom} 2500w`}
              alt="Elegant wine cellar at Bleu Provence"
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
              sizes="100vw"
              width={2500}
              height={1667}
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/85 via-brand-navy/70 to-brand-navy/30" />
          </div>
          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center text-brand-cream md:px-8">
            <Reveal className="font-architects flex items-center gap-3 text-base font-semibold uppercase tracking-[0.25em] text-brand-gold/90 md:mb-4 md:mt-[-50px]">
              Stay Connected
            </Reveal>
            <Reveal as="h1" className="mt-6 text-4xl leading-tight md:text-6xl">
              Join Our Newsletter
            </Reveal>
            <Reveal className="mt-6 text-lg text-brand-cream/90 md:text-xl">
              Sign-up to receive the latest news and information about specials
              at Bleu Provence French restaurant and Bleu Provence Fine Wines
              retail store.
            </Reveal>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:bg-gradient-to-t md:from-background/95 md:to-transparent" />
        </section>

        {/* Newsletter Form Section */}
        <section
          id="newsletter-form-section"
          className="scroll-mt-[30px] md:scroll-mt-[75px] bg-brand-cream/60 py-20"
        >
          <div className="mx-auto max-w-4xl px-4 md:px-8">
            <div className="grid gap-14 md:grid-cols-2 md:gap-20">
              <Reveal className="space-y-6">
                <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
                  Stay Updated
                </p>
                <h2 className="text-3xl text-brand-navy md:text-4xl">
                  Never Miss a <strong>Special Moment</strong>
                </h2>
                <p className="text-base leading-relaxed text-brand-navy/80">
                  Be the first to know about our seasonal menus, exclusive wine
                  releases, special events, and limited-time offers. Our
                  newsletter brings the taste of Provence directly to your
                  inbox.
                </p>
                <div className="space-y-4">
                  {[
                    "Seasonal menu previews",
                    "Wine tasting event invitations",
                    "Exclusive member discounts",
                    "Chef's special announcements",
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-center gap-3">
                      <CheckCircle2 className="h-5 w-5 text-brand-gold" />
                      <span className="text-sm text-brand-navy/80">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal className="relative">
                <div className="absolute -inset-4 -left-6 -top-8 hidden rounded-[2.5rem] border border-brand-gold/40 md:block" />
                <div className="relative mt-14 rounded-[2rem] bg-white p-8 shadow-md md:mt-0">
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-2xl font-semibold text-brand-navy mb-2">
                        Thank You for Subscribing!
                      </h3>
                      <p className="text-brand-navy/80">
                        You have been successfully added to our newsletter. Look
                        for our next update in your inbox soon.
                      </p>
                    </div>
                  ) : (
                    <form
                      id="newsletter-form"
                      className="scroll-mt-[150px] space-y-4"
                      onSubmit={handleSubmit}
                    >
                      <div className="space-y-2">
                        <div>
                          <label
                            htmlFor="email1"
                            className="text-brand-navy font-medium"
                          >
                            Email Address *
                          </label>
                          <Input
                            id="email1"
                            type="email"
                            name="email"
                            autoComplete="email"
                            value={email1}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>,
                            ) => setEmail1((e.target as HTMLInputElement).value)}
                            required
                            placeholder="your.email@example.com"
                            className="mt-1 border-brand-gold/30 focus:border-brand-gold"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="email2"
                            className="text-brand-navy font-medium"
                          >
                            Confirm Email Address *
                          </label>
                          <Input
                            id="email2"
                            type="email"
                            name="email"
                            autoComplete="email"
                            value={email2}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>,
                            ) => setEmail2((e.target as HTMLInputElement).value)}
                            required
                            placeholder="your.email@example.com"
                            className="mt-1 border-brand-gold/30 focus:border-brand-gold"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="firstname"
                            className="text-brand-navy font-medium"
                          >
                            Firstname *
                          </label>
                          <Input
                            id="firstname"
                            type="text"
                            name="firstName"
                            autoComplete="given-name"
                            value={firstName}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>,
                            ) => setFirstName((e.target as HTMLInputElement).value)}
                            required
                            placeholder="John"
                            className="mt-1 border-brand-gold/30 focus:border-brand-gold"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="lastname"
                            className="text-brand-navy font-medium"
                          >
                            Lastname *
                          </label>
                          <Input
                            id="lastname"
                            type="text"
                            name="lastName"
                            autoComplete="family-name"
                            value={lastName}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>,
                            ) => setLastName((e.target as HTMLInputElement).value)}
                            required
                            placeholder="Doe"
                            className="mt-1 border-brand-gold/30 focus:border-brand-gold"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="phone"
                            className="text-brand-navy font-medium"
                          >
                            Phone Number (Optional)
                          </label>
                          <Input
                            id="phone"
                            type="tel"
                            name="phone"
                            autoComplete="tel"
                            value={phone}
                            onChange={(
                              e: React.ChangeEvent<HTMLInputElement>,
                            ) => setPhone((e.target as HTMLInputElement).value)}
                            placeholder="(555) 123-4567"
                            className="mt-1 border-brand-gold/30 focus:border-brand-gold"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-start space-x-2">
                          <input
                            id="consent"
                            type="checkbox"
                            name="consent"
                            required
                            className="peer mt-1 h-4 w-4 rounded border-2 border-brand-gold/30 bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 checked:bg-brand-gold checked:border-brand-gold checked:hover:bg-brand-gold hover:border-brand-gold/80 transition-all disabled:cursor-not-allowed disabled:opacity-50"
                          />
                          <label
                            htmlFor="consent"
                            className="text-sm text-brand-navy/80 leading-relaxed cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex-1"
                          >
                            I agree to receive marketing communications from
                            Bleu Provence
                          </label>
                        </div>

                        <div className="rounded-lg border border-brand-gold/20 bg-brand-cream/50 p-4 h-[80px] overflow-scroll">
                          <p className="text-xs text-brand-navy/70 leading-relaxed">
                            By submitting this form, you are consenting to
                            receive marketing emails from: Bleu Provence, 1234
                            8th Street South, Naples, FL, 34102 United States,
                            http://bleuprovencenaples.com. You can revoke your
                            consent to receive emails at any time by using the
                            SafeUnsubscribe® link, found at the bottom of every
                            email. Emails are serviced by Constant Contact.
                          </p>
                        </div>
                      </div>

                      {error && (
                        <div className="rounded-lg border border-red-300 bg-red-50 p-4">
                          <p className="text-sm text-red-700">{error}</p>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={cn(
                          buttonPrimary,
                          "w-full justify-center",
                          isSubmitting && "opacity-50 cursor-not-allowed",
                        )}
                        aria-disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Subscribing...
                          </>
                        ) : (
                          <>
                            <Mail className="h-4 w-4 mr-2" />
                            Subscribe to Newsletter
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section
          id="newsletter-benefits"
          className="scroll-mt-[75px] relative overflow-hidden bg-brand-navy py-24 md:py-30 lg:py-40 text-brand-cream"
        >
          <div
            className="absolute inset-0 opacity-70"
            style={backgroundStyle}
          />
          <div className="relative mx-auto max-w-6xl px-4 md:px-8">
            <div className="text-center mb-16">
              <Reveal>
                <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-brand-gold/90">
                  Newsletter Benefits
                </p>
              </Reveal>
              <Reveal>
                <h2 className="mt-4 text-3xl md:text-4xl">
                  Exclusive Access to Our World
                </h2>
              </Reveal>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Seasonal Previews",
                  description:
                    "Be the first to see our new seasonal menus before they're available to the public.",
                  icon: "🍽️",
                },
                {
                  title: "Wine Releases",
                  description:
                    "Get notified about new wine arrivals and limited releases from our curated selection.",
                  icon: "🍷",
                },
                {
                  title: "Special Events",
                  description:
                    "Receive invitations to exclusive wine tastings, chef's table dinners, and special events.",
                  icon: "⭐",
                },
              ].map((benefit) => (
                <Reveal key={benefit.title}>
                  <div className="rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur text-center">
                    <div className="text-4xl mb-4">{benefit.icon}</div>
                    <h3 className="text-xl font-semibold text-brand-gold mb-3">
                      {benefit.title}
                    </h3>
                    <p className="text-base leading-relaxed text-brand-cream/80">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-16 text-center">
              <div className="inline-block rounded-3xl border border-brand-gold/30 bg-white/10 p-8 backdrop-blur">
                <h3 className="text-2xl font-semibold text-brand-gold mb-4">
                  Join Our Culinary Family
                </h3>
                <p className="text-base leading-relaxed text-brand-cream/80 max-w-2xl mx-auto">
                  When you subscribe to our newsletter, you become part of our
                  extended Bleu Provence family. Stay connected with the latest
                  from our farm, kitchen, and wine cellar—all delivered directly
                  to your inbox.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact-newsletter" className="bg-brand-cream/70 py-24">
          <div className="mx-auto max-w-5xl px-4 text-center md:px-8">
            <Reveal className="mx-auto flex items-center max-w-2xl flex-col gap-4">
              <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
                Questions?
              </p>
              <h2 className="text-3xl text-brand-navy md:text-4xl">
                We're Here to Help
              </h2>
              <p className="text-base leading-relaxed text-brand-navy/80">
                Have questions about our newsletter or need assistance with your
                subscription? Don't hesitate to reach out to our team.
              </p>
            </Reveal>
            <Reveal className="mt-12 grid gap-8 text-left sm:grid-cols-2">
              <div className="space-y-3 rounded-3xl border border-brand-gold/30 bg-white/70 p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/80">
                  Email Support
                </h3>
                <a
                  href="mailto:bleuprovencenaples@hotmail.com"
                  className="flex items-center gap-2 text-sm text-brand-navy/80 transition hover:text-brand-gold"
                >
                  <Mail
                    className="h-5 w-5 text-brand-gold"
                    aria-hidden="true"
                  />
                  {CONTACT_INFO.email}
                </a>
                <p className="text-sm text-brand-navy/60 ml-7">
                  For newsletter and subscription inquiries
                </p>
              </div>
              <div className="space-y-3 rounded-3xl border border-brand-gold/30 bg-white/70 p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/80">
                  Phone Support
                </h3>
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="flex items-center gap-2 text-sm text-brand-navy/80 transition hover:text-brand-gold"
                >
                  <Phone
                    className="h-5 w-5 text-brand-gold"
                    aria-hidden="true"
                  />
                  {CONTACT_INFO.phoneFormatted}
                </a>
                <p className="text-sm text-brand-navy/60 ml-7">
                  For general restaurant inquiries
                </p>
              </div>
            </Reveal>
          </div>
        </section>
        <BackToTopButton />
      </PageLayout>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Newsletter Subscription - Bleu Provence",
            description:
              "Subscribe to the Bleu Provence newsletter for the latest news, special offers, and information about our French restaurant and wine retail store.",
            url: "https://bleuprovencenaples.com/newsletter",
            publisher: {
              "@type": "Restaurant",
              name: "Bleu Provence",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1234 8th Street South",
                addressLocality: "Naples",
                addressRegion: "FL",
                postalCode: "34102",
                addressCountry: "US",
              },
              telephone: CONTACT_INFO.phoneFormatted,
              email: CONTACT_INFO.email,
            },
          }),
        }}
      />
    </>
  );
}
