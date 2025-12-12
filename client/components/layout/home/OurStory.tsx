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
          <p className="text-base leading-relaxed text-brand-navy/80">
            Since <strong className="text-brand-navy">1999</strong>,
            <strong className="text-brand-navy"> Bleu Provence</strong> has been
            a
            <strong className="text-brand-navy">
              {" "}
              family-owned Naples institution
            </strong>{" "}
            founded by Jacques and Lysielle Cariot. Today, the{" "}
            <strong className="text-brand-navy">second generation</strong>,
            Clément and Kevin Cariot, proudly{" "}
            <strong className="text-brand-navy">carry on the tradition</strong>{" "}
            with the same
            <strong className="text-brand-navy"> passion</strong>.
          </p>
          <p className="text-base leading-relaxed opacity-90">
            A <strong className="text-brand-navy">family restaurant</strong>{" "}
            where
            <strong className="text-brand-navy"> authenticity</strong>,
            <strong className="text-brand-navy"> warmth</strong>, and
            <strong className="text-brand-navy"> dedication</strong> are passed
            down from generation to generation. Our{" "}
            <strong className="text-brand-navy">elegant French bistro</strong>{" "}
            celebrates
            <strong className="text-brand-navy"> Provence cuisine</strong>,
            <strong className="text-brand-navy"> artisanal savoir-faire</strong>
            , and the
            <strong className="text-brand-navy">
              {" "}
              stories shared around the table
            </strong>
            .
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
            className="relative mt-14 rounded-[2rem] object-cover shadow-2xl md:mt-0 w-full h-full aspect-square"
            width={1200}
            height={1200}
            loading="lazy"
          />
        </Reveal>
      </div>
    </section>
  );
};
