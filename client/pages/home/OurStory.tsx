import { useTopbarSlider } from "@/components/layout/PageLayout";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import familyImage from "@/assets/images/home/Kevin_Clement-small.jpg";
import familyImageWebp from "@/assets/images/home/Kevin_Clement-small.webp";
import { Link } from "react-router-dom";
import { buttonSecondary } from "@/constants/buttonStyles";
import { MoveRight } from "lucide-react";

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
          <h2 className="text-3xl md:text-4xl">
            A <strong>French restaurant</strong> rooted in
            <strong> authenticity</strong> and <strong>hospitality</strong>
          </h2>
          <p className="text-lg leading-relaxed text-brand-navy/80">
            Since 1999,{" "}
            <strong className="text-brand-navy">Bleu Provence</strong> has been
            a{" "}
            <strong className="text-brand-navy">
              family-owned Naples institution
            </strong>{" "}
            founded by Jacques and Lysielle Cariot. Today, the second
            generation, Clément and Kevin Cariot, proudly carry on the tradition
            with the same passion.
          </p>
          <p className="text-lg leading-relaxed opacity-90">
            A family restaurant where authenticity, warmth, and dedication are
            passed down from generation to generation. Our{" "}
            <strong className="text-brand-navy">elegant French bistro</strong>{" "}
            celebrates{" "}
            <strong className="text-brand-navy">Provence cuisine</strong>,
            artisanal savoir-faire, and the stories shared around the table.
          </p>
          <div className="pt-2 text-center md:text-left">
            <Link
              to="/menu"
              className={cn(buttonSecondary, "text-brand-navy border-brand-navy hover:bg-brand-navy hover:text-brand-cream")}
            >
              View Our Menu
            </Link>
          </div>

        </Reveal>
        <Reveal className="relative -mt-10 md:mt-0">
          <div className="absolute -inset-4 -left-6 -top-8 hidden rounded-[2.5rem] border border-brand-gold/40 md:block" />
          <ImageOptimized
            src={familyImageWebp}
            fallbackSrc={familyImage}
            alt="The Cariot family at Bleu Provence with smiles and warmth"
            title="Clément and Kevin Cariot"
            className="relative mt-14 rounded-[2rem] object-cover shadow-2xl md:mt-0 w-full h-full aspect-square"
            width={1200}
            height={1200}
            fetchPriority="low"
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
};
