import { Link } from "react-router-dom";
import { useTopbarSlider } from "@/components/layout/PageLayout";
import { buttonSecondary } from "@/constants/buttonStyles";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import fruits from "@/assets/images/home/fruits.png";
import fruitsWebp from "@/assets/images/home/fruits.webp";
import farmLogo from "@/assets/images/home/farm_logo.png";
import farmLogoWebp from "@/assets/images/home/farm_logo.webp";
import farmLogo2L from "@/assets/images/home/farm_logo_2L.png";
import farmLogo2LWebp from "@/assets/images/home/farm_logo_2L.webp";
import { useUmami } from "@/hooks/useUmami";

export default function Farm() {
  const { isTopbarSliderVisible } = useTopbarSlider();
  const { trackEvent } = useUmami();

  return (
    <section
      id="farm"
      className={cn(
        "bg-brand-cream pt-20 pb-16 md:pb-12 md:pt-32",
        isTopbarSliderVisible
          ? "scroll-mt-[60px] md:scroll-mt-[65px]"
          : "scroll-mt-[30px] md:scroll-mt-[25px]",
      )}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mx-auto grid grid-cols-1 max-w-6xl gap-8 px-4 md:grid-cols-2 md:px-8 md:gap-20 pb-20">
          <Reveal className="relative order-2">
            <div className="absolute -inset-4 -left-6 -top-8 -right-6 hidden rounded-[2.5rem] border border-brand-gold/40 md:block" />
            <ImageOptimized
              src={fruitsWebp}
              fallbackSrc={fruits}
              alt="Fresh pate dish showcasing Bleu Provence's culinary artistry"
              title="Fresh organic fruits from Sanctuary Organic Farm"
              className="relative mt-14 rounded-[2rem] object-cover shadow-2xl md:mt-0 w-full h-full aspect-[3/4]"
              width={1200}
              height={1600}
              loading="lazy"
            />
          </Reveal>
          <Reveal className="flex flex-col space-y-6 h-full">
            <ImageOptimized
              src={farmLogo2LWebp}
              // srcSet={`${farmLogoWebp} 800w, ${farmLogo2LWebp} 1200w`}
              // srcSetFallback={`${farmLogo} 800w, ${farmLogo2L} 1200w`}
              fallbackSrc={farmLogo2L}
              alt="Sanctuary Organic Farm logo"
              title="Sanctuary Organic Farm"
              className="-mt-14 mb-6 w-[300px] mx-auto"
              width={480}
              height={290}
              loading="lazy"
            />
            <h2 className="text-3xl text-brand-navy md:text-4xl grow-2">
              A s<strong>ustainable</strong> approach rooted in{" "}
              <strong>nature</strong> and <strong>flavor</strong>
            </h2>
            <p className="text-base leading-relaxed text-brand-navy/80">
              Nestled in Corkscrew Swamp, our <strong className="text-brand-navy">65-acre farm</strong> is
              more than a source of ingredients—it's the{" "}
              <strong className="text-brand-navy">heart of our culinary philosophy</strong>. Here, we use{" "}
              <strong className="text-brand-navy">no chemical products or pesticides</strong>, growing
              everything in <strong className="text-brand-navy">natural harmony</strong> and letting the
              <strong className="text-brand-navy"> rhythms of the moon</strong> guide our harvest, not
              control it.
            </p>
            <p className="text-base leading-relaxed text-brand-navy/80">
              This <strong className="text-brand-navy">dedication to nature</strong> means every ingredient
              tells a story. The <strong className="text-brand-navy">chef visits the fields</strong>,
              letting the
              <strong className="text-brand-navy"> season's bounty</strong>—from papayas to peppers—directly
              inspire our
              <strong className="text-brand-navy"> daily specials</strong> and{" "}
              <strong className="text-brand-navy">seasonal menus</strong>. When you dine with us, you are
              experiencing
              <strong className="text-gold">pure, peak flavor</strong>, truly a
              <strong className="text-brand-navy"> journey from our soil to your plate</strong>.
            </p>
            <div className="flex justify-center items-center grow">
              <Link
                to="/farm"
                onClick={() => trackEvent('home_farm_click_cta')}
                className={cn(
                  buttonSecondary,
                  "text-brand-navy border-brand-gold",
                )}
              >
                Explore Our Farm
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
