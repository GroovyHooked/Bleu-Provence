import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Wine } from "lucide-react";
import { useTopbarSlider } from "@/components/layout/PageLayout";
import { cn } from "@/lib/utils";
import { buttonSecondary } from "@/constants/buttonStyles";
import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { WINE_LIST_LINK } from "@/constants/contact";
import fineWinesLogo from "@/assets/images/home/finewines_logo.png";
import fineWinesLogoWebp from "@/assets/images/home/finewines_logo.webp";
import jacquesAndWineImage from "@/assets/images/home/Jacques.jpg";
import jacquesAndWineImageWebp from "@/assets/images/home/Jacques.webp";
import { useUmami } from "@/hooks/useUmami";

export default function WineSection() {
  const { isTopbarSliderVisible } = useTopbarSlider();
  const { trackEvent } = useUmami();

  return (
    <section
      id="wine"
      className={cn(
        "bg-brand-navy py-24 md:py-32 text-brand-cream",
        isTopbarSliderVisible
          ? "scroll-mt-[110px] md:scroll-mt-[65px]"
          : "scroll-mt-[70px] md:scroll-mt-[45px]",
      )}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-2 md:gap-20">
          <Reveal className="flex flex-col space-y-6 order-1 md:order-2">
            <ImageOptimized
              src={fineWinesLogoWebp}
              fallbackSrc={fineWinesLogo}
              alt="Bleu Provence Fine Wines logo"
              title="Bleu Provence Fine Wines"
              className="w-[255px] md:w-[270px] mx-auto md:mx-0 md:-ml-2 md:-mb-1 brightness-0 invert opacity-95"
              width={396}
              height={204}
              loading="lazy"
            />
            <h2 className="editorial-heading text-3xl font-normal leading-[1.18] text-brand-cream md:text-[2.6rem]">
              Our <strong>passion</strong> for <strong>wine</strong> honors{" "}
              <strong>artisan</strong> winemakers and <strong>terroir</strong>{" "}
              distinctions
            </h2>
            <p className="text-[17px] leading-[1.82] text-brand-cream/80">
              Our wine list features over{" "}
              <strong className="font-semibold text-brand-cream">
                3,000 carefully selected references
              </strong>
              . A tribute to artisan winemakers, devoted to their craft and
              their land.{" "}
              <strong className="font-semibold text-brand-cream">
                Authentic terroir wines
              </strong>
              , chosen to elevate every dish and every moment.
            </p>
            <div className="flex flex-col gap-3.5 pt-1 sm:flex-row sm:items-center">
              <a
                href={WINE_LIST_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("ui_home_click_check_wine_list")}
                className={cn(
                  buttonSecondary,
                  "text-brand-cream border-brand-gold/80 hover:text-brand-gold text-center px-6",
                )}
              >
                <span className="whitespace-nowrap">Check Our Wine List</span>
              </a>
              <a
                href="https://www.bleuprovencefinewines.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("ui_home_click_shop_wine_online")}
                className={cn(
                  buttonSecondary,
                  "text-brand-cream border-brand-cream/40 hover:border-brand-gold hover:text-brand-gold text-center px-6",
                )}
              >
                <span className="whitespace-nowrap">Shop Wine Online</span>
              </a>
            </div>
            <div className="text-center md:text-left">
              <Link
                to="/wine"
                onClick={() => trackEvent("ui_home_click_explore_wine_cellar")}
                className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.14em] text-brand-gold transition-colors hover:text-brand-cream"
              >
                <span>Explore Our Wine Cellar</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-brand-gold/20 bg-white/[0.04] p-5 transition-colors hover:border-brand-gold/40">
                <div className="flex items-center gap-4">
                  <Wine
                    className="h-7 w-7 shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-2xl font-medium text-brand-gold">
                      3,000+
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-brand-cream/70">
                      Wine references
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-brand-gold/20 bg-white/[0.04] p-5 transition-colors hover:border-brand-gold/40">
                <div className="flex items-center gap-4">
                  <Sparkles
                    className="h-7 w-7 shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-2xl font-medium text-brand-gold">
                      Artisan
                    </p>
                    <p className="text-xs uppercase tracking-[0.18em] text-brand-cream/70">
                      Curated domaines
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col-reverse md:flex-col gap-8 w-full justify-center order-2 md:order-1">
            <Reveal className="relative">
              <div
                className="absolute -inset-3 -left-4 -top-4 hidden rounded-[1.4rem] border border-brand-gold/30 md:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                <ImageOptimized
                  src={jacquesAndWineImageWebp}
                  fallbackSrc={jacquesAndWineImage}
                  alt="Jacques Cariot showcasing Bleu Provence wines"
                  title="Jacques Cariot in the Wine Cellar"
                  className="w-full max-h-[560px] md:max-h-[440px] object-cover aspect-[3/4] transition-transform duration-700 ease-out hover:scale-[1.02]"
                  width={1200}
                  height={1600}
                  loading="lazy"
                />
              </div>
            </Reveal>
            <Reveal className="rounded-2xl border border-brand-gold/25 bg-white/[0.05] p-7 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold/90">
                Since 2005
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-brand-cream">
                Wine Award Legacy
              </h3>
              <p className="mt-3 text-[15px] leading-[1.78] text-brand-cream/80">
                For 20 years since 2005, our restaurant has been honored with
                prestigious wine awards, celebrating our curated selection of
                rare vintages and organic Provence wines. Our sommeliers craft
                exquisite food and wine pairings that elevate the essence of our
                cuisine.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
