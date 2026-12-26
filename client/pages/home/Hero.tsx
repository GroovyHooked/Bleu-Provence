import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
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
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 md:h-52"
        style={{
          background:
            "linear-gradient(to top, hsl(var(--background)) 0%, hsl(var(--background) / 0.85) 14%, hsl(var(--background) / 0.6) 30%, hsl(var(--background) / 0.34) 48%, hsl(var(--background) / 0.14) 66%, hsl(var(--background) / 0.04) 84%, transparent 100%)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}
