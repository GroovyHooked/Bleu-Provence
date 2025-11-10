import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { useWhichDevice } from "@/hooks/use-mobile";
import heroImage from "@/assets/images/Bouillabaisse.jpg";
import heroImageWebp from "@/assets/images/Bouillabaisse.webp";
import heroImageMobile from "@/assets/images/Bouillabaisse-mobile.jpg";
import heroImageWebpMobile from "@/assets/images/Bouillabaisse-mobile.webp";
import logoImage from "@/assets/images/logo_bleu_provence-dark.png";
import logoImageWebp from "@/assets/images/logo_bleu_provence-dark.webp";
export default function Hero() {
  const deviceType = useWhichDevice();

  return (
    <section
      id="home"
      className="scroll-mt-[75px] relative flex min-h-screen items-center justify-center overflow-hidden pb-8 pt-8 md:pb-0 md:pt-0"
    >
      <div className="absolute inset-0">
        <ImageOptimized
          src={deviceType.isMobile ? heroImageWebpMobile : heroImageWebp}
          fallbackSrc={deviceType.isMobile ? heroImageMobile : heroImage}
          alt="Elegant dining room at Bleu Provence with warm lighting"
          className="h-full w-full object-cover"
          loading="eager"
          decoding="async"
          sizes="100vw"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/85 via-brand-navy/70 to-brand-navy/30" />
      </div>
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 text-center text-brand-cream md:px-8 -mt-24">
        <Reveal className="">
          <ImageOptimized
            src={logoImageWebp}
            fallbackSrc={logoImage}
            alt="Bleu Provence Logo"
            className="w-full max-w-[900px] xl:max-w-[900px] h-auto rounded-2xl object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </Reveal>
        <Reveal className="flex items-center gap-4 text-sm uppercase text-brand-gold">
          <p className="font-architects text-[0.8rem] font-[500] uppercase tracking-[0.25em] text-brand-cream drop-shadow-lg">
            Cariot Family · Since 1999
          </p>
        </Reveal>
      </div>
      <h1 className="sr-only">Authentic French Bistro in Naples Florida</h1>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:bg-gradient-to-t md:from-background/95 md:to-transparent" />
    </section>
  );
};
