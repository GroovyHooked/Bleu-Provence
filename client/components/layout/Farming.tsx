import { Leaf, Sun, Moon, Heart, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import farmData from "@/data/farm.json";

// Mappage des chaînes d'icônes aux composants
const iconMap = {
  Leaf: Leaf,
  Moon: Moon,
  Heart: Heart,
  Sun: Sun,
};
 
export const FarmingPhilosophy = () => {
    return (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {(farmData.farmingPrinciples ?? []).map((principle, index) => {
                // Récupérer le composant d'icône à partir du mappage
                const IconComponent = iconMap[principle.icon] || Leaf;

                return (
                  <Reveal
                    key={`${principle?.title}-${index}`}
                    className="rounded-2xl border border-brand-gold/20 bg-white/[0.05] p-7 text-center backdrop-blur-sm transition-all duration-300 hover:border-brand-gold/45 hover:bg-white/[0.09]"
                  >
                    <IconComponent
                      className="h-9 w-9 text-brand-gold mx-auto mb-4"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-xl font-medium text-brand-cream mb-3">
                      {principle?.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-brand-cream/80">
                      {principle?.description}
                    </p>
                  </Reveal>
                );
            })}
        </div>
    );
}

export const Ingredients = () => {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {(farmData.farmProducts ?? []).map((product, index) => (
        <Reveal
          key={`${product?.name}-${index}`}
          className="rounded-2xl border border-brand-gold/25 bg-white/85 p-7 shadow-editorial transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-gold/50 hover:shadow-editorial-hover"
        >
          <div className="text-3xl mb-3">{product?.icon}</div>
          <h3 className="font-display text-xl font-medium text-brand-navy mb-4">
            {product?.name}
          </h3>
          <ul className="space-y-2">
            {product?.uses.map((use, useIndex) => (
              <li
                key={useIndex}
                className="flex items-center gap-2.5 text-[15px] text-brand-navy/75"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-gold" />
                {use}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
};

