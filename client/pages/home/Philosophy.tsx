import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { useTopbarSlider } from "@/components/layout/PageLayout";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/Reveal";
import { ImageOptimized } from "@/components/ui/ImageOptimized";
import { PHILOSOPHY_VALUES } from "@/constants/constants";
import coqAuVin from "@/assets/images/home/Coq-au-Vin.jpg";
import coqAuVinWebp from "@/assets/images/home/Coq-au-Vin.webp";
export default function Philosophy() {
  const { isTopbarSliderVisible } = useTopbarSlider();

  return (
    <section
      id="philosophy"
      className={cn(
        "bg-brand-navy py-24 md:py-32 text-brand-cream",
        isTopbarSliderVisible
          ? "scroll-mt-[60px] md:scroll-mt-[65px]"
          : "scroll-mt-[30px] md:scroll-mt-[35px]",
      )}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="grid grid-cols-1 items-center gap-14 md:grid-cols-2 md:gap-20 pb-20">
          <Reveal className="relative order-2 md:order-1">
            <div
              className="absolute -inset-3 -left-4 -top-4 hidden rounded-[1.4rem] border border-brand-gold/30 md:block"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <ImageOptimized
                src={coqAuVinWebp}
                fallbackSrc={coqAuVin}
                alt="Fresh pate dish showcasing Bleu Provence's culinary artistry"
                title="Coq au Vin - Traditional French Cuisine"
                className="w-full h-full aspect-[4/5] object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                width={1200}
                height={1600}
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal className="space-y-6 order-1 md:order-2">
            <p className="font-architects inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.26em] text-brand-gold">
              <span className="hidden xs-sm:block h-px w-8 bg-brand-gold/75" aria-hidden="true" />
              Our Philosophy
            </p>
            <h2 className="editorial-heading text-3xl font-normal leading-[1.18] text-brand-cream md:text-[2.6rem]">
              <strong>Simple, refined, and flavorful</strong> cuisine crafted
              from <strong>fresh local ingredients</strong>
            </h2>
            <p className="text-[17px] leading-[1.82] text-brand-cream/80">
              <strong className="font-semibold text-brand-cream">
                Bleu Provence
              </strong>{" "}
              embodies the true spirit of the French bistro: simple, refined,
              and flavorful cuisine made from{" "}
              <strong className="font-semibold text-brand-cream">
                fresh, raw, and unprocessed ingredients
              </strong>
              . Many of our products come directly from our farm, ensuring
              unmatched flavors and freshness.
            </p>
            <p className="text-[17px] leading-[1.82] text-brand-cream/80">
              Every dish tells the story of homemade flavor and{" "}
              <strong className="font-semibold text-brand-cream">
                authentic terroir
              </strong>
              . From sun-drenched produce to delicate herbs, our cuisine
              celebrates{" "}
              <strong className="font-semibold text-brand-cream">
                Provençal tradition and excellence
              </strong>
              .
            </p>
            <div className="grid gap-3.5 pt-2 sm:grid-cols-2">
              {PHILOSOPHY_VALUES.map((value) => (
                <div
                  key={value}
                  className="flex items-center gap-3 rounded-xl border border-brand-gold/20 bg-white/[0.04] px-4 py-3.5 transition-colors duration-200 hover:border-brand-gold/45 hover:bg-white/[0.07]"
                >
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-brand-gold"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium tracking-wide text-brand-cream/95">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mx-auto max-w-3xl border-t border-brand-gold/25 pt-14 text-center">
          <p className="font-architects inline-flex items-center gap-3 text-xs md:text-sm font-semibold uppercase tracking-[0.26em] text-brand-gold">
            <span className="hidden xs-sm:block h-px w-6 bg-brand-gold/60" aria-hidden="true" />
            From the Kitchen
            <span className="hidden xs-sm:block h-px w-6 bg-brand-gold/60" aria-hidden="true" />
          </p>
          <p className="mt-5 text-[17px] leading-[1.85] text-brand-cream/85">
            Each evening, our kitchen honors classic Provençal{" "}
            <em className="font-display italic text-brand-cream">savoir-faire</em>{" "}
            with signature dishes including{" "}
            <em className="font-display italic text-brand-cream">Coq au Vin</em>,{" "}
            <em className="font-display italic text-brand-cream">Bouillabaisse</em>,{" "}
            <em className="font-display italic text-brand-cream">
              Escargots à la Vigneronne
            </em>
            ,{" "}
            <em className="font-display italic text-brand-cream">Loup de Mer</em>,
            and{" "}
            <em className="font-display italic text-brand-cream">
              Lysielle&apos;s Classic Quiche Lorraine
            </em>
            .
          </p>
          <div className="mt-6">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 text-sm font-medium uppercase tracking-[0.14em] text-brand-gold transition-colors hover:text-brand-cream"
            >
              <span>Explore Our Dinner Menu</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
