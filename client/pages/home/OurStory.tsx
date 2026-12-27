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
        "bg-brand-cream/60 py-24 md:py-32",
        isTopbarSliderVisible
          ? "scroll-mt-[60px] md:scroll-mt-[55px]"
          : "scroll-mt-[20px] md:scroll-mt-[15px]",
      )}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 md:grid-cols-2 md:gap-20 md:px-8">
        <Reveal className="space-y-6">
          <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-bleuProvence-subtitle">
            <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/80" aria-hidden="true" />
            Our Story
          </p>
          <h2 className="editorial-heading text-3xl font-normal leading-[1.18] text-brand-navy md:text-[2.6rem]">
            A <strong>French restaurant</strong> rooted in{" "}
            <strong>authenticity</strong> and <strong>hospitality</strong>
          </h2>
          <p className="text-[17px] leading-[1.82] text-brand-navy/80">
            Since 1999,{" "}
            <strong className="font-semibold text-brand-navy">
              Bleu Provence
            </strong>{" "}
            has been a{" "}
            <strong className="font-semibold text-brand-navy">
              family-owned Naples institution
            </strong>{" "}
            founded by Jacques and Lysielle Cariot in the heart of Crayton Cove
            in Old Naples, moments from 5th Avenue South. Today, the second
            generation, Clément and Kevin Cariot, proudly carry on the tradition
            for guests across Southwest Florida and beyond.
          </p>
          <p className="text-[17px] leading-[1.82] text-brand-navy/80">
            A family restaurant where authenticity, warmth, and dedication are
            passed down from generation to generation. Our{" "}
            <strong className="font-semibold text-brand-navy">
              elegant French bistro
            </strong>{" "}
            celebrates{" "}
            <strong className="font-semibold text-brand-navy">
              Provence cuisine
            </strong>
            , artisanal savoir-faire, and the stories shared around the table.
          </p>
        </Reveal>
        <Reveal className="relative">
          <div
            className="absolute -inset-3 -left-4 -top-4 hidden rounded-[1.4rem] border border-brand-gold/35 md:block"
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-2xl shadow-editorial">
            <ImageOptimized
              src={familyImageWebp}
              fallbackSrc={familyImage}
              alt="The Cariot family at Bleu Provence with smiles and warmth"
              title="Clément and Kevin Cariot"
              className="w-full h-full aspect-square object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
              width={1200}
              height={1200}
              fetchPriority="low"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
};
