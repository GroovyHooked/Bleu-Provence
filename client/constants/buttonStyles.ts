import { cn } from "@/lib/utils";

export const buttonBase =
  "inline-flex items-center justify-center rounded-full px-4 py-2 md:px-4 lg:px-5 md:py-2 lg:py-2.5 text-sm font-semibold tracking-wide transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

/**
 * Styles de bouton primaire réutilisables
 */
export const buttonPrimary = "inline-flex items-center gap-2 rounded-full bg-brand-gold px-6 py-3 font-semibold text-brand-navy hover:text-white shadow-lg shadow-brand-gold/40 transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold";

/**
 * Styles de bouton secondaire réutilisables
 */
export const buttonSecondary = "inline-flex items-center gap-2 rounded-full border border-brand-gold px-6 py-3 font-semibold text-brand-cream transition duration-300 hover:-translate-y-0.5 hover:bg-brand-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold";

/**
 * Fonction utilitaire pour combiner les styles de bouton avec des classes personnalisées
 */
export const getButtonClass = (variant: "primary" | "secondary", className?: string) => {
  const baseClass = variant === "primary" ? buttonPrimary : buttonSecondary;
  return cn(baseClass, className);
};