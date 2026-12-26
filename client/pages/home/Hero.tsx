import { Link } from "react-router-dom";
import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { buttonPrimary, buttonSecondary } from "@/constants/buttonStyles";
import { RESY_LINK } from "@/constants/contact";
import { cn } from "@/lib/utils";
import { useUmami } from "@/hooks/useUmami";
import heroImage from "@/assets/images/home/Bouillabaisse.jpg";
import heroImageWebp from "@/assets/images/home/Bouillabaisse.webp";
import heroImage480 from "@/assets/images/home/Bouillabaisse-480.jpg";
import heroImageWebp480 from "@/assets/images/home/Bouillabaisse-480.webp";
import heroImage768 from "@/assets/images/home/Bouillabaisse-768.jpg";
import heroImageWebp768 from "@/assets/images/home/Bouillabaisse-768.webp";
import heroImage1024 from "@/assets/images/home/Bouillabaisse-1024.jpg";
import heroImageWebp1024 from "@/assets/images/home/Bouillabaisse-1024.webp";
import heroImage1440 from "@/assets/images/home/Bouillabaisse-1440.jpg";
import heroImageWebp1440 from "@/assets/images/home/Bouillabaisse-1440.webp";
import heroImage1920 from "@/assets/images/home/Bouillabaisse-1920.jpg";
import heroImageWebp1920 from "@/assets/images/home/Bouillabaisse-1920.webp";

import logoImage from "@/assets/images/home/logo_bleu_provence.png";
import logoImageWebp from "@/assets/images/home/logo_bleu_provence.webp";

export default function Hero() {
  const { trackEvent } = useUmami();

  return (
    <section
      id="home"
      className="scroll-mt-[75px] relative flex min-h-screen items-center justify-center overflow-hidden pb-16 pt-20 md:pb-12 md:pt-16"
    >
      <div className="absolute inset-0">
        <ImageOptimized
          src={heroImageWebp1024}
          srcSet={`${heroImageWebp480} 480w, ${heroImageWebp768} 768w, ${heroImageWebp1024} 1024w, ${heroImageWebp1440} 1440w, ${heroImageWebp1920} 1920w, ${heroImageWebp} 2500w`}
          fallbackSrc={heroImage1024}
          srcSetFallback={`${heroImage480} 480w, ${heroImage768} 768w, ${heroImage1024} 1024w, ${heroImage1440} 1440w, ${heroImage1920} 1920w, ${heroImage} 2500w`}
          alt="Elegant dining room at Bleu Provence with warm lighting"
          title="Bouillabaisse at Bleu Provence"
          className="h-full w-full object-cover scale-[1.01]"
          loading="eager"
          decoding="async"
          sizes="100vw"
          width={2500}
          height={1667}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/80 via-brand-navy/60 to-brand-navy/85" />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_56%_36%_at_50%_40%,rgba(248,243,235,0.24)_0%,transparent_70%)]"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center text-brand-cream md:px-8 -mt-6 md:-mt-10">
        <Reveal className="relative">
          <ImageOptimized
            src={logoImageWebp}
            fallbackSrc={logoImage}
            alt="Bleu Provence Logo"
            title="Bleu Provence Logo"
            className="w-full max-w-[660px] md:max-w-[780px] h-auto object-contain drop-shadow-[0_2px_22px_rgba(250,245,235,0.42)]"
            width={900}
            height={450}
            loading="eager"
            fetchPriority="high"
          />
        </Reveal>

        <Reveal className="mt-1 flex items-center gap-4 text-brand-cream">
          <span className="hidden xs-sm:block h-px w-10 bg-brand-gold/80" aria-hidden="true" />
          <p className="font-architects text-xs md:text-sm font-medium uppercase tracking-[0.28em] text-brand-cream [text-shadow:0_1px_12px_rgba(12,23,45,0.85)]">
            Cariot Family · Since 1999
          </p>
          <span className="hidden xs-sm:block h-px w-10 bg-brand-gold/80" aria-hidden="true" />
        </Reveal>

        <Reveal className="mt-3">
          <p className="text-xs md:text-sm uppercase tracking-[0.22em] text-brand-cream/90 [text-shadow:0_1px_12px_rgba(12,23,45,0.85)]">
            Crayton Cove · Old Naples, Florida
          </p>
        </Reveal>

        <Reveal className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <a
            href={RESY_LINK}
            rel="noopener noreferrer"
            onClick={() => trackEvent("home_hero_click_book_table")}
            className={cn(buttonPrimary, "min-w-[180px]")}
          >
            Book a Table
          </a>
          <Link
            to="/menu"
            onClick={() => trackEvent("home_hero_click_explore_menu")}
            className={cn(
              buttonSecondary,
              "min-w-[180px] border-brand-cream/55 bg-brand-navy/25 backdrop-blur-sm text-brand-cream hover:border-brand-gold hover:bg-brand-gold/15 hover:text-white",
            )}
          >
            Explore Menu
          </Link>
        </Reveal>
      </div>

      {/* Minimalist scroll hairline indicator */}
      <div
        className="pointer-events-none absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        aria-hidden="true"
      >
        <span className="h-10 w-px bg-brand-gold/80 motion-safe:animate-scroll-line" />
      </div>

      <h1 className="sr-only">
        Authentic French Bistro &amp; Award-Winning Wine Cellar in Naples, FL
      </h1>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/35 to-transparent" />
    </section>
  );
}
