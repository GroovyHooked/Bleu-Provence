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
          ? "border-b border-brand-gold/20 pb-3 last:border-0"
          : "border-b border-brand-gold/20 pb-6 last:border-0"
      }
    >
      <div className="flex flex-col">
        {/* Header row with name, gluten-free label, and price */}
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center flex-1 flex-wrap">
            <h3 className="text-2xl font-display text-brand-navy mr-2">
              {item.name}
            </h3>
            {item.glutenFree && (
              <span
                className="text-center text-xs bg-brand-gold/10 text-brand-gold px-2 py-1 rounded-full whitespace-nowrap"
                aria-label="Gluten-Free"
              >
                Gluten-Free
              </span>
            )}
          </div>
          <div className="text-xl font-semibold text-brand-gold ml-2 md:whitespace-nowrap">
            {item.priceText && typeof item.price === "string" ? (
              <p className="text-sm font-normal text-right md:text-xl break-words max-w-[120px] md:max-w-none">
                {item.price}
              </p>
            ) : item.priceText && Array.isArray(item.price) ? (
              item.price.map((price: string, priceIndex) => (
                <p
                  key={priceIndex}
                  className="text-sm font-normal text-right md:text-base break-words max-w-[120px] md:max-w-none"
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
            <p className="text-base text-brand-navy/80 italic mt-1">
              {item.nameFr}
            </p>
          )}
          {sectionId !== "sides" && <p className="text-base text-brand-navy/80 mt-2 max-w-2xl">
            {item.description}
          </p>}
          {item.descriptionFr && (
            <p className="text-base text-brand-navy/70 italic mt-1 max-w-2xl">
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
  <div className="mb-12">
    <Reveal className="mb-6">
      <h2 className="text-2xl font-display font-semibold text-brand-navy mb-1">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm text-brand-navy/70 italic">{subtitle}</p>
      )}
    </Reveal>
    <div className="space-y-8">
      {items.map((item, index) => (
        <MenuItem key={`${item.price}-${index}`} item={item} index={index} sectionId={id} />
      ))}
    </div>
  </div>
));
(MenuSection as any).displayName = "MenuSection";
