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
      className="scroll-mt-[75px] relative flex min-h-screen items-center justify-center overflow-hidden pb-8 pt-8 md:pb-0 md:pt-0"
      style={{ minHeight: "100vh", position: "relative" }}
    >
      <div
        className="hero-bg absolute inset-0"
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      >
        <ImageOptimized
          src={heroImageWebp1024} // Passe la version WebP par défaut (pour la première <source>)
          srcSet={`${heroImageWebp480} 480w, ${heroImageWebp768} 768w, ${heroImageWebp1024} 1024w, ${heroImageWebp1440} 1440w, ${heroImageWebp1920} 1920w, ${heroImageWebp} 2500w`}
          fallbackSrc={heroImage1024} // Passe la version JPG par défaut (pour l'<img> de repli)
          srcSetFallback={`${heroImage480} 480w, ${heroImage768} 768w, ${heroImage1024} 1024w, ${heroImage1440} 1440w, ${heroImage1920} 1920w, ${heroImage} 2500w`}
          alt="Elegant dining room at Bleu Provence with warm lighting"
          className="hero-img h-full w-full object-cover"
          style={{ aspectRatio: "2500/1667", width: "100%", height: "100%", objectFit: "cover" }}
          loading="eager"
          decoding="async"
          sizes="100vw"
          width={2500}
          height={1667}
          fetchPriority="high"
        />
        <div className="overlay absolute inset-0 bg-gradient-to-br from-brand-navy/85 via-brand-navy/70 to-brand-navy/30" />
      </div>
      <div className="content relative z-10 mx-auto max-w-4xl flex flex-col items-center px-4 text-center text-brand-cream md:px-8 -mt-24">
        <Reveal initiallyVisible className="">
          <ImageOptimized
            src={logoImageWebp}
            fallbackSrc={logoImage}
            alt="Bleu Provence Logo"
            className="logo w-full max-w-[900px] xl:max-w-[900px] h-auto rounded-2xl object-cover"
            style={{ aspectRatio: "5/2" }}
            width={900}
            height={450}
            loading="eager"
            fetchPriority="high"
          />
        </Reveal>
        <Reveal initiallyVisible className="text-gold flex items-center gap-4 text-sm uppercase text-brand-gold h-8 md:h-10 leading-tight">
          <p className="font-architects text-[0.8rem] font-[500] uppercase tracking-[0.25em] text-brand-cream drop-shadow-lg">
            Cariot Family · Since 1999
          </p>
        </Reveal>
      </div>
      <h1 className="sr-only">Authentic French Bistro in Naples Florida</h1>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:bg-gradient-to-t md:from-background/95 md:to-transparent" />
    </section>
  );
}
