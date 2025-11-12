import { useTopbarSlider } from "@/components/layout/PageLayout";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import familyImage from "@/assets/images/home/Kevin_Clement-small.jpg";
import familyImageWebp from "@/assets/images/home/Kevin_Clement-small.webp";

export default function OurStory() {
      const { isTopbarSliderVisible } = useTopbarSlider();

  return (
    <section
      id="our-story"
      className={cn(
        "bg-brand-cream/60 pt-20 pb-36 md:pb-38 md:pt-32",
        isTopbarSliderVisible
          ? "scroll-mt-[60px] md:scroll-mt-[55px]"
          : "scroll-mt-[20px] md:scroll-mt-[15px]",
      )}
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-4 md:grid-cols-2 md:px-8 md:gap-20">
        <Reveal className="space-y-6">
          <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-bleuProvence-subtitle">
            Our Story
          </p>
          <h2 className="text-3xl text-brand-navy md:text-4xl">
            A <strong>French</strong> restaurant rooted in
            <strong> authenticity</strong> and <strong>hospitality</strong>
          </h2>
          <p className="text-base leading-relaxed text-brand-navy/80">
            Since <span className="text-primary">1999</span>,
            <span className="text-primary"> Bleu Provence</span> has been a
            <span className="text-header">
              {" "}
              family-owned Naples institution
            </span>{" "}
            founded by
            <span className="text-header"> Jacques and Lysielle Cariot</span>.
            Today, the <span className="text-primary">second generation</span>,
            <span className="text-header"> Clément and Kevin Cariot</span>,
            proudly
            <span className="text-highlight"> carry on the tradition</span> with
            the same
            <span className="text-accent"> passion</span>.
          </p>
          <p className="text-base leading-relaxed text-brand-navy/80">
            A <span className="text-header">family restaurant</span> where
            <span className="text-highlight"> authenticity</span>,
            <span className="text-highlight"> warmth</span>, and
            <span className="text-highlight"> dedication</span> are passed down
            from generation to generation. Our
            <span className="text-primary"> elegant French bistro</span>{" "}
            celebrates
            <span className="text-accent"> Provence cuisine</span>,
            <span className="text-accent"> artisanal savoir-faire</span>, and
            the{" "}
            <span className="text-highlight">
              stories shared around the table
            </span>
            .
          </p>
        </Reveal>
        <Reveal className="relative -mt-10 md:mt-0">
          <div className="absolute -inset-4 -left-6 -top-8 hidden rounded-[2.5rem] border border-brand-gold/40 md:block" />
          <ImageOptimized
            src={familyImageWebp}
            fallbackSrc={familyImage}
            alt="The Cariot family at Bleu Provence with smiles and warmth"
            className="relative mt-14 rounded-[2rem] object-cover shadow-2xl md:mt-0 w-full h-full aspect-square"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
};
