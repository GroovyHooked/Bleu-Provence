import { memo } from "preact/compat";
import { Reveal } from "@/components/Reveal";

// Memoized menu item component to prevent unnecessary re-renders
interface MenuItemProps {
  item: {
    name: string;
    nameFr?: string;
    description: string;
    descriptionFr?: string;
    price: string | Array<string>;
    priceText?: boolean;
    glutenFree?: boolean;
  };
  index: number;
  sectionId: string;
}

const MenuItem = memo(({ item, index, sectionId }: MenuItemProps) => {
  return (
    <Reveal
      key={`${item.price}-${index}`}
      className={
        sectionId === "sides"
          ? "border-b border-brand-gold/20 pb-3.5 last:border-0"
          : "border-b border-brand-gold/20 pb-6 last:border-0"
      }
    >
      <div className="flex flex-col">
        {/* Header row with name, gluten-free label, and price */}
        <div className="flex justify-between items-baseline gap-4 mb-1.5">
          <div className="flex items-center flex-1 flex-wrap gap-2">
            <h3 className="text-[21px] md:text-2xl font-display font-medium text-brand-navy">
              {item.name}
            </h3>
            {item.glutenFree && (
              <span
                className="inline-flex items-center rounded-full border border-brand-gold/40 bg-brand-gold/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-bleuProvence-subtitle whitespace-nowrap"
                aria-label="Gluten-Free"
              >
                Gluten-Free
              </span>
            )}
          </div>
          <div className="text-lg md:text-xl font-semibold tabular-nums text-bleuProvence-goldAccessible ml-2 md:whitespace-nowrap">
            {item.priceText && typeof item.price === "string" ? (
              <p className="text-sm font-medium text-right md:text-lg break-words max-w-[130px] md:max-w-none">
                {item.price}
              </p>
            ) : item.priceText && Array.isArray(item.price) ? (
              item.price.map((price: string, priceIndex) => (
                <p
                  key={priceIndex}
                  className="text-sm font-medium text-right md:text-base break-words max-w-[130px] md:max-w-none"
                >
                  {price}
                </p>
              ))
            ) : (
              item.price
            )}
          </div>
        </div>

        {/* French name and descriptions */}
        <div
          className={
            item.priceText && Array.isArray(item.price)
              ? "mt-[-15px] md:mt-[-40px] md:max-w-[70vw] lg:max-w-[80%]"
              : ""
          }
        >
          {item.nameFr && (
            <p className="font-display text-[15px] text-brand-navy/75 italic mt-0.5">
              {item.nameFr}
            </p>
          )}
          {sectionId !== "sides" && (
            <p className="text-[15.5px] leading-[1.7] text-brand-navy/80 mt-2 max-w-2xl">
              {item.description}
            </p>
          )}
          {item.descriptionFr && (
            <p className="text-sm text-brand-navy/65 italic mt-1 max-w-2xl">
              {item.descriptionFr}
            </p>
          )}
        </div>
      </div>
    </Reveal>
  );
});
(MenuItem as any).displayName = "MenuItem";

export const MenuSection = memo(({
  id,
  title,
  subtitle,
  items,
}: {
  id: string;
  title: string;
  subtitle?: string;
  items: Array<{
    name: string;
    nameFr?: string;
    description: string;
    descriptionFr?: string;
    price: string | Array<string>;
    priceText?: boolean;
    glutenFree?: boolean;
  }>;
}) => (
  <div className="mb-14">
    <Reveal className="mb-7 border-b border-brand-gold/35 pb-3.5">
      <h2 className="text-xl md:text-2xl font-display font-medium uppercase tracking-[0.08em] text-brand-navy mb-1">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-bleuProvence-subtitle">
          {subtitle}
        </p>
      )}
    </Reveal>
    <div className="space-y-7">
      {items.map((item, index) => (
        <MenuItem key={`${item.price}-${index}`} item={item} index={index} sectionId={id} />
      ))}
    </div>
  </div>
));
(MenuSection as any).displayName = "MenuSection";
