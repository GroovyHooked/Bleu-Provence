import { useEffect, useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import "/client/menu-styles.css";
import { Sparkles, Utensils, ChevronUp } from "lucide-react";


// Reuse button styles from other pages
const buttonPrimary =
  "inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3 font-semibold text-brand-navy shadow-lg shadow-brand-gold/40 transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold hover:text-white";

// Menu section component for reusability
const MenuSection = ({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle?: string;
  items: {
    name: string;
    nameFr?: string;
    description: string;
    descriptionFr?: string;
    price: string | Array<string>;
    priceText?: boolean;
    glutenFree?: boolean;
  }[];
}) => (
  <div className="mb-12">
    <Reveal className="mb-6">
      <h3 className="text-2xl font-display font-semibold text-brand-navy mb-1">
        {title}
      </h3>
      {subtitle && (
        <p className="text-sm text-brand-navy/70 italic">{subtitle}</p>
      )}
    </Reveal>
    <div className="space-y-8">
      {items.map((item, index) => (
        <Reveal
          key={index}
          className="border-b border-brand-gold/20 pb-6 last:border-0"
        >
          <div className="flex flex-col">
            {/* Header row with name, gluten-free label, and price */}
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center flex-1 flex-wrap">
                <h4 className="text-xl font-display text-brand-navy mr-2">
                  {item.name}
                </h4>
                {item.glutenFree && (
                  <span className="text-center text-xs bg-brand-gold/10 text-brand-gold px-2 py-1 rounded-full whitespace-nowrap">
                    Gluten-Free
                  </span>
                )}
              </div>
              <span className="text-xl font-semibold text-brand-gold ml-2 md:whitespace-nowrap">
                {item.priceText && typeof item.price === "string" ? (
                  <p className="text-sm font-normal text-right md:text-xl break-words max-w-[120px] md:max-w-none">
                    {item.price}
                  </p>
                ) : item.priceText && typeof item.price === "object" ? (
                  item.price.map((price: string, priceIndex) => (
                    <p key={priceIndex} className="text-sm font-normal text-right md:text-base break-words max-w-[120px] md:max-w-none">
                      {price}
                    </p>
                  ))
                ) : (
                  item.price
                )}
              </span>
            </div>

            {/* French name and descriptions */}
            <div
              className={
                item?.priceText && typeof item.price === "object"
                  ? "mt-[-15px] md:mt-[-40px]"
                  : ""
              }
            >
              {item.nameFr && (
                <p className="text-sm text-brand-navy/80 italic mt-1">
                  {item.nameFr}
                </p>
              )}
              <p className="text-sm text-brand-navy/80 mt-2 max-w-2xl">
                {item.description}
              </p>
              {item.descriptionFr && (
                <p className="text-sm text-brand-navy/70 italic mt-1 max-w-2xl">
                  {item.descriptionFr}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </div>
);

export default function Menu() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  
  useEffect(() => {
    // Handle scroll for back-to-top button
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  
  useEffect(() => {
    const previousTitle = document.title;

    const ensureMeta = (name: string) => {
      let element = document.querySelector<HTMLMetaElement>(
        `meta[name="${name}"]`,
      );
      let created = false;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
        created = true;
      }
      return { element, created };
    };

    const descriptionMeta = ensureMeta("description");
    const keywordsMeta = ensureMeta("keywords");

    const previousDescription = descriptionMeta.element.getAttribute("content");
    const previousKeywords = keywordsMeta.element.getAttribute("content");

    const description =
      "Explore Bleu Provence's exquisite menu featuring authentic Provençal cuisine, fresh seafood, and French culinary traditions.";
    const keywords =
      "Bleu Provence menu, French cuisine Naples, Provençal dishes, seafood menu, fine dining Naples";

    document.title = "Bleu Provence | Menu";
    descriptionMeta.element.setAttribute("content", description);
    keywordsMeta.element.setAttribute("content", keywords);

    return () => {
      document.title = previousTitle;
      if (previousDescription) {
        descriptionMeta.element.setAttribute("content", previousDescription);
      } else if (descriptionMeta.created) {
        descriptionMeta.element.remove();
      } else {
        descriptionMeta.element.removeAttribute("content");
      }

      if (previousKeywords) {
        keywordsMeta.element.setAttribute("content", previousKeywords);
      } else if (keywordsMeta.created) {
        keywordsMeta.element.remove();
      } else {
        keywordsMeta.element.removeAttribute("content");
      }
    };
  }, []);

  return (
    <>
      <PageLayout mainClassName="bg-brand-cream/70">
        <div className="space-y-8 flex flex-col items-center mt-8">
          <Reveal className="inline-flex gap-2 rounded-full border border-brand-navy/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.3em] uppercase text-brand-gold/90 w-[230px]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <p className="text-brand-navy">Bleu Provence</p>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </Reveal>
        </div>

        {/* Menu Content */}
        <section className="bg-brand-cream/80 py-10">
          <div className="mx-auto max-w-4xl px-4 md:px-8">
            <Reveal className="mx-auto max-w-3xl text-center mb-16">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
                Culinary Excellence
              </p>
              <h2 className="mt-4 font-display font-semibold text-3xl text-brand-navy md:text-4xl">
                A Taste of Provence in Every Dish
              </h2>
              <p className="mt-6 text-base leading-relaxed text-brand-navy/80">
                Our menu celebrates the rich culinary traditions of Provence,
                featuring fresh seafood, locally-sourced ingredients, and
                authentic French techniques passed down through generations.
              </p>

              {/* Menu Navigation */}
              <div className="mt-8">
                <p className="text-xs text-brand-navy/60 mb-3 md:hidden">Scroll horizontally to see all sections</p>
                <div className="relative">
                  {/* Gradient indicators for horizontal scroll */}
                  <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-brand-cream/80 to-transparent z-10 pointer-events-none md:hidden"></div>
                  <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-brand-cream/80 to-transparent z-10 pointer-events-none md:hidden"></div>
                  
                  {/* Scrollable container on mobile, flex-wrap on larger screens */}
                  <div className="flex md:flex-wrap md:justify-center gap-2 md:gap-3 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
                    {[
                      { id: "soupes-salades", name: "Soups & Salads" },
                      { id: "appetizers", name: "Appetizers" },
                      { id: "fish-shellfish", name: "Fish & Shellfish" },
                      { id: "slow-cooked", name: "Slow-Cooked" },
                      { id: "grilled-meat", name: "Grilled Meat" },
                      { id: "vegetarian", name: "Vegetarian" },
                      { id: "sides", name: "Sides" },
                      { id: "dessert", name: "Dessert" },
                    ].map((section) => (
                      <a
                        key={section.id}
                        href={`#${section.id}`}
                        className="inline-flex items-center shrink-0 rounded-full border border-brand-gold/30 bg-white/70 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium text-brand-navy transition hover:bg-brand-gold/10 hover:text-brand-gold"
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById(section.id)?.scrollIntoView({
                            behavior: "smooth",
                          });
                        }}
                      >
                        {section.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Soupes et Salades */}
            <div id="soupes-salades" className="scroll-mt-[85px]">
              <MenuSection
                title="SOUPES ET SALADES"
                items={[
                  {
                    name: "Provençal Fish Soup",
                    nameFr:
                      "Soupe de Poisson Provençale Servi avec de la Rouille, des Croutons et du Gruyère Rapé",
                    description:
                      "Smoothly blended and served with Rouille, Croutons and Gruyere Cheese on the side",
                    price: "$14.99",
                  },
                  {
                    name: "Porcini Mushroom & Chestnut Velouté",
                    nameFr:
                      "Velouté de Champignons et de Châtaignes fini avec de l'huile de Truffe Blanche",
                    description: "Finished with White Truffle Oil",
                    price: "$15.99",
                    glutenFree: true,
                  },
                  {
                    name: "Mesclun Mixed Green Salad",
                    nameFr:
                      "Mesclun Salade Verte avec Melon, Concombres, Tomates Cerises, Échalotes, Olives et Vinaigrette Balsamique au Basilic",
                    description:
                      "Cantaloupe, Cucumbers, Cherry Tomatoes, Shallots, Olives and a Balsamic Basil Vinaigrette",
                    price: "$12.99",
                    glutenFree: true,
                  },
                  {
                    name: "Beetroot and Goat Cheese",
                    nameFr:
                      "Betterave et fromage de chèvre, Vierge de poires et betteraves, tomates cerises, noix de pécan grillées, vinaigrette au champagne et au miel",
                    description:
                      "Pear and Beets Vierge, Cherry Tomatoes, Roasted Pecan Nuts, Champagne and Honey Vinaigrette",
                    price: "$16.99",
                    glutenFree: true,
                  },
                  {
                    name: "Arugula and Smoked Salmon Salad",
                    nameFr:
                      "Salade de Roquette et Saumon Fumé, Fenouil Râpé, Parmesan, Oignon Rouge, Concombre Mariné et Sauce Verte Acidulée",
                    description:
                      "Shaved Fennel, Parmesan, Red Onion, Pickled Cucumber and Tangy Green Sauce",
                    price: "$16.99",
                    glutenFree: true,
                  },
                  {
                    name: "Burrata and Cherry Tomato",
                    nameFr:
                      "Burrata et Tomates cerises, Duo de Pestos Basilic et Tomate, Roquette, Echalotes, Olives, huile de Jalapeño, Pignons de Pin et Coulis de Tomates Jaunes",
                    description:
                      "Duo of Pestos Basil and Tomato, Arugula, Shallots, Olives, Jalapeno Oil, Pinenuts and Yellow Tomato Coulis",
                    price: "$17.99",
                    glutenFree: true,
                  },
                ]}
              />
            </div>

            {/* Appetizers */}
            <div id="appetizers" className="scroll-mt-[85px]">
              <MenuSection
                title="APPETIZERS"
                items={[
                  {
                    name: "Seared Foie Gras",
                    nameFr:
                      "Foie Gras Poêlé avec Gastrique au Vin Rouge à la Cannelle, pain aux Bananes Grillé, Chutney de Bananes et de Curry June",
                    description:
                      "Cinnamon Red Wine Gastrique, Toasted Banana Bread, Yellow Curry-Banana Chutney",
                    price: "$28.99",
                  },
                  {
                    name: "Escargot",
                    nameFr:
                      "Escargot de Bourgogne, Beurre à l'Ail et au Persil",
                    description:
                      "(6) Cooked in White Burgundy, Garlic and Parsley Butter",
                    price: "$18.99",
                    glutenFree: true,
                  },
                  {
                    name: "Smoked Salmon Tartare",
                    nameFr:
                      "Tartare de Saumon fumé Pomme, Japeño, Echalotes, Coriandre, Guacamole au Fruit de la Passion, Vinaigrette Miso et Chips de Sésame",
                    description:
                      "Apple, Jalapeno, Shallots, Cilantro, Guacamole with Passion Fruit, Miso Vinaigrette and Sesame Chips",
                    price: "$21.99",
                  },
                  {
                    name: "Roasted Maine Lobster",
                    nameFr:
                      "Homard rôti du Maine 85g de chair de homard, houmous de pois chiches, gel de yuzu, émulsion de bisque de homard et huile d'origan",
                    description:
                      "3oz of Lobster Meat, Chickpea Hummus, Yuzu Gel, Lobster Bisque Emulsion and Oregano Oil",
                    price: "$21.99",
                    glutenFree: true,
                  },
                  {
                    name: "Pan-Grilled Mussels",
                    nameFr: "Moules Grillées a l’ail et au Persil",
                    description: "Lemon, Garlic and Parsley",
                    price: "$18.99",
                    glutenFree: true,
                  },
                  {
                    name: "Lysielle's Lorraine",
                    nameFr:
                      "Quiche au Bacon et au Gruyère accompagné d’une Salade Mixte",
                    description:
                      "Quiche with Bacon and Gruyere Cheese served with Mixed Salad",
                    price: "$19.99",
                  },
                  {
                    name: "Traditional Pâté en Croûte",
                    nameFr:
                      "Pâté en croûte traditionnel avec champignons, foie gras et pistaches cuits au four dans une croûte feuilletée, servis avec salade mixte, oignons marinés et cornichons",
                    description:
                      "Mushrooms, Foie Gras and Pistachios baked in a Pastry Crust served with Mixed Salad, Pickled Onions and Cornichons",
                    price: "$23.99",
                  },
                  {
                    name: "Cheese Plate",
                    nameFr:
                      "Assiette de Fromages et Charcuteries Accompagné de Noix, Confit d’Abricots au Vin Rouge et du Pain. Fromages : Brie, Pecorino à la truffe et Comté vieilli",
                    description:
                      "Served with Roasted Nuts, Red Wine Apricot Confit and Bread. Your Choice of 3 Items. Cheeses: Brie, Truffle Pecorino and Aged Comté",
                    price: "$20.99",
                  },
                  {
                    name: "Warm Artisan Bread",
                    nameFr:
                      "Pain Artisanaux Chaud servi avec Beurre Fouetté à l'ail et au Romarin et Tapenade",
                    description:
                      "Served with Whipped Garlic & Rosemary Butter and Olive Tapenade",
                    priceText: true,
                    price: "Available upon Request",
                  },
                ]}
              />
            </div>

            {/* Fish and Shellfish */}
            <div id="fish-shellfish" className="scroll-mt-[85px]">
              <MenuSection
                title="POISSONS ET CRUSTACÉS"
                subtitle="FISH AND SHELLFISH"
                items={[
                  {
                    name: "Black Grouper",
                    nameFr:
                      "Merou Poêlé, Sauce Vierge Papaye et Citron Vert, Mousseline de Carottes et Curcuma, Chips de Patates Douces",
                    description:
                      "Pan-Sautéed, Papaya and Lime Vierge Sauce, Carrot and Turmeric Mousseline, Sweet Potato Chips",
                    price: "$41.99",
                    glutenFree: true,
                  },
                  {
                    name: "Loup de Mer",
                    nameFr:
                      "Loup de Mer grillé avec Peau à la Plancha, Sauce Citronnée aux Câpres, Fenouil Gratiné au Parmesan",
                    description:
                      "Mediterranean Sea Bass grilled skin-on à la Plancha, served with Lemon Caper Sauce and Parmesan Gratinated Fennel",
                    price: "$40.99",
                    glutenFree: true,
                  },
                  {
                    name: "Moules-Frites",
                    nameFr:
                      "Moules Poêlées au Citron, servies avec Frites. Choix de Sauce Ail Persil ou Sauce Bourride au Safran",
                    description:
                      "Pan-Grilled Mussels with Lemon, served with French Fries. Choice of Garlic Parsley Sauce or Saffron Bourride Sauce",
                    price: "$38.99",
                    glutenFree: true,
                  },
                  {
                    name: "Grilled Stuffed Encomets (Squid)",
                    nameFr:
                      "Calamars farcis grillés Farcis au mérou et au persil, servis avec un risotto au citron vert et à l'encre de seiche et une sauce bourride au safran",
                    description:
                      "Filled with Grouper and Parsley, served with Lime and Squid Ink Risotto and Saffron-Infused Bourride Sauce",
                    price: "$38.99",
                  },
                ]}
              />
            </div>

            {/* Slow-Cooked */}
            <div id="slow-cooked" className="scroll-mt-[85px]">
              <MenuSection
                title="VIANDES MIJOTÉES"
                subtitle="SLOW-COOKED"
                items={[
                  {
                    name: "Wagyu Short Ribs Bourguignon",
                    nameFr:
                      "Boeuf Bourguignon au Wagyu Braisé, servi avec une Reduction de Vin Rouge, servi avec du fromage suisse crémeux, de la polenta au romarin et des champignons sautés",
                    description:
                      "Braised in Red Wine Reduction, served with Creamy Swiss Cheese Rosemary Polenta and Sautéed Mushrooms",
                    price: "$51.99",
                  },
                  {
                    name: "Duck Leg Confit",
                    nameFr:
                      "Confit de Cuisse de Canard, Sauce aux Figues et au Porto, servie avec une Mousseline de Patate Douce Fumée, et Panisse Niçoise aux Pois Chiches",
                    description:
                      "Fig and Porto Wine Sauce, served with Smoked Sweet Potato Mousseline and Chickpea Panisse Niçoise",
                    price: "$43.99",
                    glutenFree: true,
                  },
                  {
                    name: "Lamb Parmentier",
                    nameFr:
                      "Parmentier d'agneau Agneau Braisé à l'ail et au Thym, Sauce Tomate, garni d'une Mousseline de Pommes de Terre crémeuse gratinée",
                    description:
                      "Braised Lamb with Garlic and Thyme, Tomato Sauce, topped with a Gratinated Creamy Potato Mousseline",
                    price: "$42.99",
                    glutenFree: true,
                  },
                ]}
              />
            </div>

            {/* Sautéed and Grilled Meat */}
            <div id="grilled-meat" className="scroll-mt-[85px]">
              <MenuSection
                title="VIANDES GRILLÉS ET SAUTÉS"
                subtitle="SAUTÉED AND GRILLED MEAT"
                items={[
                  {
                    name: "Wagyu Filet Mignon (7oz)",
                    nameFr:
                      "Filet de Bœuf avec Servi avec des pommes de terre Fingerling à l'ail écrasées, des épinards sautés et une sauce au poivre vert",
                    description:
                      "Served with Smashed Garlic Fingerling Potatoes, Sautéed Spinach and Green Peppercorn Sauce. Top with Seared Foie Gras for an additional $16",
                    price: "$55.99",
                    glutenFree: true,
                  },
                  {
                    name: "Creekstone Farm New York Strip Steak (10oz)",
                    nameFr:
                      "Steak de contre-filet de New York de la ferme Reekstone (280g) servi avec un gratin de truffes, des asperges grillées dauphinoises et une sauce crémeuse à la truffe",
                    description:
                      "Served with Truffle Gratin Dauphinoism Grilled Asparagus and Creamy Truffle Sauce",
                    price: "$63.99",
                    glutenFree: true,
                  },
                  {
                    name: "Steak Tartare",
                    nameFr:
                      "Steak Tartare de Filet Mignon avec Câpres, Échalotes, Parmesan, Persil, Tomates Séchées, Pignons de Pin et Notre Sauce Signature servis avec des Frites",
                    description:
                      "Chopped Wagyu Filet Mignon with Capers, Shallots, Parmesan, Parsley, Sundried Tomato, Pinenuts and our Signature Sauce Served with French Fries",
                    price: "$44.99",
                    glutenFree: true,
                  },
                ]}
              />
            </div>

            {/* Vegetarian */}
            <div id="vegetarian" className="scroll-mt-[85px]">
              <MenuSection
                title="VEGETARIAN"
                items={[
                  {
                    name: "Provençal Ratatouille",
                    nameFr:
                      "Lasagne à la Provençale avec Tomate, Aubergine, Gratiné Chèvre et Parmesan",
                    description:
                      "with a Skewer of Grilled Artichokes and Baby Potatoes",
                    price: "$31.99",
                  },
                ]}
              />
            </div>

            {/* Sides */}
            <div id="sides" className="scroll-mt-[85px]">
              <MenuSection
                title="SIDES"
                items={[
                  {
                    name: "Truffle Fries",
                    description: "",
                    price: "$10",
                  },
                  {
                    name: "Parmesan Pomme Frites",
                    description: "",
                    price: "$8",
                  },
                  {
                    name: "Asparagus (Steamed or Grilled)",
                    description: "",
                    price: "$8",
                    glutenFree: true,
                  },
                  {
                    name: "Sautéed Mushrooms",
                    description: "",
                    price: "$8",
                    glutenFree: true,
                  },
                  {
                    name: "Truffle Gratin Dauphinois",
                    description: "",
                    price: "$8",
                    glutenFree: true,
                  },
                ]}
              />
            </div>

            {/* Dessert */}
            <div id="dessert" className="scroll-mt-[85px]">
              <MenuSection
                title="DESSERT"
                items={[
                  {
                    name: "Honey Lavender Crème Brûlée",
                    nameFr: "Crème Brûlée Infusée à la Lavande",
                    description: "",
                    price: "$13.50",
                    glutenFree: true,
                  },
                  {
                    name: "Warm Chocolate Cake",
                    nameFr:
                      "Fondant au Chocolat avec sa Boule de Glace au Chocolat, servi avec une Crème Anglaise Dulcey Caramélisée",
                    description:
                      "Topped with Chocolate Ice Cream, Served with Caramelized Dulcey Crème Anglaise",
                    price: "$15.50",
                  },
                  {
                    name: "Profiteroles",
                    nameFr:
                      "Servi avec une Glace à la Vanille, une Sauce au Chocolat et des Amandes Effilées",
                    description:
                      "Served with Vanilla Ice Cream, Chocolate Sauce and Shaved Almonds",
                    price: "$13.50",
                  },
                  {
                    name: "Apple Tart Tatin",
                    nameFr:
                      "Tarte Tatin aux Pommes servi avec Glace a la Vanille",
                    description: "Served with Vanilla Ice Cream",
                    price: "$15.50",
                  },
                  {
                    name: "Dark Chocolate Mousse",
                    nameFr:
                      "Mousse au Chocolat Noir garnie d'Espuma au Chocolat Blanc et de Perles de Chocolat",
                    description:
                      "Topped with White Chocolate Espuma and Chocolate Pearls",
                    price: "$14.50",
                  },
                  {
                    name: "Exotic Pavlova",
                    nameFr:
                      "Pavlova avec Ananas, Fruit de la Passion, Mangue et Glace à la Noix de Coco",
                    description:
                      "Pineapple, Passion Fruit, Mango and Coconut Ice Cream",
                    price: "$14.50",
                    glutenFree: true,
                  },
                  {
                    name: "Ice Cream & Sorbets",
                    nameFr: "Vanille, Chocolat, Noix de Coco, Framboise",
                    description: "Vanilla, Chocolate, Coconut, Raspberry",
                    priceText: true,
                    price: ["1 Scoop $6", "2 Scoops $11", "3 Scoops $15.50"],
                  },
                  {
                    name: "Cheese Plate",
                    nameFr:
                      "Assiette de Fromages et Charcuteries Accompagné de Noix, Confit d’Abricots au Vin Rouge et du Pain. Fromages: Brie, Pecorino à la truffe et Comté vieilli",
                    description:
                      "Served with Roasted Nuts, Red Wine Apricot Confit and Bread. Cheeses: Brie, Pont-l’Évêque, Truffle Pecorino and Aged Comté",
                    price: "$20.99",
                  },
                ]}
              />
            </div>

            {/* Menu Footer */}
            <Reveal className="mt-16 flex flex-col items-center justify-between gap-6 rounded-3xl bg-brand-cream/90 p-8 text-center text-brand-navy shadow-inner shadow-brand-gold/10 md:flex-row md:text-left">
              <div className="max-w-xl space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold/90">
                  Culinary Experience
                </p>
                <p className="text-lg font-medium text-brand-navy">
                  Our menu changes seasonally to showcase the freshest
                  ingredients
                </p>
                <p className="text-sm leading-relaxed text-brand-navy/70">
                  For special dietary requirements or allergies, please inform
                  your server.
                </p>
              </div>
              <div className="flex items-center gap-4 rounded-full border border-brand-gold/30 bg-white/70 px-6 py-3 text-sm font-semibold text-brand-navy">
                <Utensils
                  className="h-5 w-5 text-brand-gold"
                  aria-hidden="true"
                />
                Bon Appétit!
              </div>
            </Reveal>
          </div>
        </section>
      </PageLayout>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={cn(
          "fixed bottom-8 right-8 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold shadow-lg transition-all duration-300 hover:bg-brand-navy",
          showBackToTop ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-label="Back to top"
      >
        <ChevronUp className="h-6 w-6 text-white" />
      </button>
    </>
  );
}
