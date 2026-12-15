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
                    className="rounded-3xl border border-white/20 bg-white/5 p-8 text-center backdrop-blur"
                  >
                    <IconComponent
                      className="h-12 w-12 text-brand-gold mx-auto mb-4"
                      aria-hidden="true"
                    />
                    <h3 className="text-xl font-semibold text-brand-gold mb-3">
                      {principle?.title}
                    </h3>
                    <p className="text-base leading-relaxed text-brand-cream/80">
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
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {(farmData.farmProducts ?? []).map((product, index) => (
        <Reveal
          key={`${product?.name}-${index}`}
          className="rounded-3xl border border-brand-gold/20 bg-white/60 p-8 shadow-md hover:shadow-xl transition-shadow duration-300"
        >
          <div className="text-4xl mb-4">{product?.icon}</div>
          <h3 className="text-xl font-semibold text-brand-navy mb-4">
            {product?.name}
          </h3>
          <ul className="space-y-2">
            {product?.uses.map((use, useIndex) => (
              <li
                key={useIndex}
                className="flex items-center gap-2 text-base text-brand-navy/70"
              >
                <CheckCircle2 className="h-4 w-4 text-brand-gold" />
                {use}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
};

