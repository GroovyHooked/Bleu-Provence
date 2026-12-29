import { Link } from "react-router-dom";
import { useTopbarSlider } from "@/components/layout/PageLayout";
import { buttonSecondary } from "@/constants/buttonStyles";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import chefFarm from "@/assets/images/home/chef-gaspard-pineapples.jpg";
import chefFarmWebp from "@/assets/images/home/chef-gaspard-pineapples.webp";
import farmLogo from "@/assets/images/home/farm_logo_2L.png";
import farmLogoWebp from "@/assets/images/home/farm_logo_2L.webp";
import { useUmami } from "@/hooks/useUmami";

export default function Farm() {
  const { isTopbarSliderVisible } = useTopbarSlider();
  const { trackEvent } = useUmami();

  return (
    <section
      id="farm"
      className={cn(
        "bg-brand-cream py-24 md:py-32",
        isTopbarSliderVisible
          ? "scroll-mt-[90px] md:scroll-mt-[65px]"
          : "scroll-mt-[60px] md:scroll-mt-[25px]",
      )}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-2 md:gap-20">
          <Reveal className="relative order-2">
            <div
              className="absolute -inset-3 -left-4 -top-4 hidden rounded-[1.4rem] border border-brand-gold/35 md:block"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl shadow-editorial">
              <ImageOptimized
                src={chefFarmWebp}
                fallbackSrc={chefFarm}
                alt="Chef Gaspard Toulouppe holding two fresh organic pineapples from Sanctuary Organic Farm"
                title="Chef Gaspard Toulouppe with fresh organic pineapples from Sanctuary Organic Farm"
                className="w-full h-full aspect-[4/5] object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.02]"
                width={960}
                height={1200}
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal className="flex flex-col space-y-6 order-1">
            <ImageOptimized
              src={farmLogoWebp}
              fallbackSrc={farmLogo}
              alt="Sanctuary Organic Farm logo"
              title="Sanctuary Organic Farm"
              className="w-[220px] md:w-[210px] mx-auto md:mx-0"
              width={480}
              height={290}
              loading="lazy"
            />
            <h2 className="editorial-heading text-3xl font-normal leading-[1.18] text-brand-navy md:text-[2.6rem]">
              A <strong>sustainable</strong> approach rooted in{" "}
              <strong>nature</strong> and <strong>flavor</strong>
            </h2>
            <p className="text-[17px] leading-[1.82] text-brand-navy/80">
              Nestled in Corkscrew Swamp, our{" "}
              <strong className="font-semibold text-brand-navy">
                65-acre farm
              </strong>{" "}
              is more than a source of ingredients—it's the heart of our
              culinary philosophy. Here, we use{" "}
              <strong className="font-semibold text-brand-navy">
                no chemical products or pesticides
              </strong>
              , growing everything in natural harmony and letting the rhythms of
              the moon guide our harvest, not control it.
            </p>
            <p className="text-[17px] leading-[1.82] text-brand-navy/80">
              This dedication to nature means every ingredient tells a story.
              The chef visits the fields, letting the season's bounty—from
              papayas to peppers—directly inspire our daily specials and{" "}
              <strong className="font-semibold text-brand-navy">
                seasonal menus
              </strong>
              . When you dine with us, you are experiencing pure, peak flavor,
              truly a{" "}
              <strong className="font-semibold text-brand-navy">
                journey from our soil to your plate
              </strong>
              .
            </p>
            <div className="flex justify-center pt-2 md:justify-start">
              <Link
                to="/farm"
                onClick={() => trackEvent("home_farm_click_cta")}
                className={cn(
                  buttonSecondary,
                  "text-brand-navy border-brand-navy/80 hover:text-brand-cream hover:bg-brand-navy hover:border-brand-navy",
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
