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
        "bg-brand-navy py-24 md:py-30 text-brand-cream",
        isTopbarSliderVisible
          ? "scroll-mt-[110px] md:scroll-mt-[65px]"
          : "scroll-mt-[70px] md:scroll-mt-[45px]",
      )}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mx-auto grid grid-cols-1 max-w-6xl gap-8 px-4 md:grid-cols-2 md:px-8 md:gap-20">
          <Reveal className="flex flex-col justify-around space-y-6 h-full order-1 md:order-2">
            <ImageOptimized
              src={fineWinesLogoWebp}
              fallbackSrc={fineWinesLogo}
              alt="Bleu Provence Fine Wines logo"
              title="Bleu Provence Fine Wines"
              className="-mt-14 md:-mb-10 mx-auto md:scale-[0.7]"
              width={396}
              height={204}
              loading="lazy"
            />
            <h2 className="text-3xl md:text-4xl font-light">
              Our <strong className="font-extrabold">passion</strong> for{" "}
              <strong className="font-extrabold">wine</strong> honors{" "}
              <strong className="font-extrabold">artisan</strong> winemakers and{" "}
              <strong className="font-extrabold">terroir</strong> distinctions
            </h2>
            <p className="text-lg leading-relaxed text-brand-cream/80">
              Our wine list features over{" "}
              <strong className="text-brand-cream">
                3,000 carefully selected references
              </strong>
              . A tribute to artisan winemakers, devoted to their craft and
              their land.{" "}
              <strong className="text-brand-cream">
                Authentic terroir wines
              </strong>
              , chosen to elevate every dish and every moment.
            </p>
            <div className="flex flex-col md:flex-row gap-4 items-center justify-center md-lg:justify-around">
              <a
                href={WINE_LIST_LINK}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("ui_home_click_check_wine_list")}
                className={cn(
                  buttonSecondary,
                  "text-brand-gold border-brand-gold text-center md:px-4 lg:px-6",
                )}
              >
                <p className="text-nowrap">Check Our Wine List</p>
              </a>
              <a
                href="https://www.bleuprovencefinewines.com/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("ui_home_click_shop_wine_online")}
                className={cn(
                  buttonSecondary,
                  "text-brand-gold border-brand-gold text-center px-8 md:px-4 lg:px-6",
                )}
              >
                <p className="text-nowrap">Shop Wine Online</p>
              </a>
            </div>
            <div className="text-center md:text-left">
              <Link
                to="/wine"
                onClick={() => trackEvent("ui_home_click_explore_wine_cellar")}
                className="inline-flex items-center gap-2 text-base font-medium text-brand-gold underline-offset-4 transition-colors hover:text-brand-cream hover:underline"
              >
                Explore Our Wine Cellar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <Reveal className="rounded-3xl bg-white/5 p-6 min-w-[150px] lg:min-w-[200px]">
                <div className="flex items-center gap-4">
                  <Wine
                    className="h-10 w-10 text-brand-gold md:hidden lg:block"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-2xl font-semibold text-brand-gold">
                      3,000+
                    </p>
                    <p className="text-sm uppercase tracking-[0.2em] text-brand-cream/70">
                      Wine references
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal className="rounded-3xl bg-white/5 p-6 min-w-[150px] lg:min-w-[200px]">
                <div className="flex items-center gap-4">
                  <Sparkles
                    className="h-10 w-10 text-brand-gold md:hidden lg:block"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-2xl font-semibold text-brand-gold">
                      Artisan Domaines
                    </p>
                    <p className="text-sm uppercase tracking-[0.2em] text-brand-cream/70">
                      Curated terroirs
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </Reveal>
          <div className="flex flex-col-reverse md:flex-col gap-10 h-full w-full justify-center order-2 md:order-1">
            <Reveal>
              <ImageOptimized
                src={jacquesAndWineImageWebp}
                fallbackSrc={jacquesAndWineImage}
                alt="Jacques Cariot showcasing Bleu Provence wines"
                title="Jacques Cariot in the Wine Cellar"
                className="w-full max-h-[700px] md:max-h-[450px] rounded-[2rem] object-cover shadow-2xl aspect-[3/4]"
                width={1200}
                height={1600}
                loading="lazy"
              />
            </Reveal>
            <Reveal className="rounded-3xl bg-white/10 p-8 shadow-2xl backdrop-blur">
              <h3 className="text-3xl font-semibold text-brand-gold">
                Wine Award Legacy
              </h3>
              <p className="mt-4 text-base leading-relaxed text-brand-cream/80">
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
