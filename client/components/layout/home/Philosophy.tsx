import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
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
        "bg-brand-navy py-20 md:pb-14 md:pt-32 order-1 md:order-2 text-brand-cream",
        isTopbarSliderVisible
          ? "scroll-mt-[60px] md:scroll-mt-[65px]"
          : "scroll-mt-[30px] md:scroll-mt-[35px]",
      )}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <div className="mx-auto grid grid-cols-1 max-w-6xl gap-8 px-4 md:grid-cols-2 md:px-8 md:gap-20 pb-20">
          <Reveal className="relative order-2 md:order-1">
            <div className="absolute -inset-4 -left-6 -top-8 -right-6 hidden rounded-[2.5rem] border border-brand-gold/40 md:block" />
            <ImageOptimized
              src={coqAuVinWebp}
              fallbackSrc={coqAuVin}
              alt="Fresh pate dish showcasing Bleu Provence's culinary artistry"
              className="relative mt-14 rounded-[2rem] object-cover shadow-2xl md:mt-0 w-full h-full aspect-[3/4]"
              width={1200}
              height={1600}
              loading="lazy"
            />
          </Reveal>
          <Reveal className="space-y-6 order-1 md:order-2">
            <p className="font-architects inline-flex items-center gap-2 text-base font-semibold uppercase tracking-[0.25em] text-brand-gold">
              Our Philosophy
            </p>
            <h2 className="text-3xl font-light text-brand-cream md:text-4xl">
              <strong className="font-extrabold">
                Simple, refined, and flavorful
              </strong>{" "}
              cuisine crafted from
              <strong className="font-extrabold">
                {" "}
                fresh local ingredients
              </strong>
            </h2>
            <p className="text-base leading-relaxed text-brand-cream/80">
              <strong className="text-brand-cream">Bleu Provence</strong>{" "}
              embodies the true spirit of the
              <strong className="text-brand-cream"> French bistro</strong>:
              <strong className="text-brand-cream">
                {" "}
                simple, refined, and flavorful cuisine
              </strong>{" "}
              made from
              <strong className="text-brand-cream">
                {" "}
                fresh, raw, and unprocessed ingredients
              </strong>
              . Many of our products come directly from our{" "}
              <Link to="/farm" className="underline decoration-1 underline-offset-4 hover:text-brand-gold transition-colors">
                <strong className="text-brand-cream">farm</strong>
              </Link>, ensuring
              <strong className="text-brand-cream">
                {" "}
                unmatched flavors and freshness
              </strong>
              .
            </p>
            <p className="text-base leading-relaxed text-brand-cream/80">
              Every dish tells the story of
              <strong className="text-brand-cream"> homemade flavor</strong> and
              <strong className="text-brand-cream"> authentic terroir</strong>.
              From
              <strong className="text-brand-cream">
                {" "}
                sun-drenched produce
              </strong>{" "}
              to
              <strong className="text-brand-cream"> delicate herbs</strong>, our
              <Link to="/menu" className="underline decoration-1 underline-offset-4 hover:text-brand-gold transition-colors">
                <strong className="text-brand-cream"> cuisine</strong>
              </Link> celebrates
              <strong className="text-brand-cream">
                {" "}
                Provençal tradition and excellence
              </strong>
              .
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {PHILOSOPHY_VALUES.map((value) => (
                <Reveal
                  key={value}
                  className="flex items-center gap-3 rounded-2xl bg-white/5 px-5 py-4"
                >
                  <Sparkles
                    className="h-5 w-5 text-brand-gold md:hidden lg:inline"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold text-brand-gold">
                    {value}
                  </span>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
