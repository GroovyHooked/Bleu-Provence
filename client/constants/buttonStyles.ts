import { cn } from "@/lib/utils";

export const buttonBase =
  "inline-flex items-center justify-center rounded-full px-4 py-2 md:px-4 md:py-2 text-sm font-semibold tracking-wide transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" as const;

/**
 * Reusable primary button styles
 */
export const buttonPrimary =
  "inline-flex items-center gap-2 rounded-full bg-brand-button hover:bg-brand-buttonHover px-6 py-3 font-semibold text-brand-navy hover:text-white shadow-lg shadow-brand-button/40 transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-button border border-brand-buttonHover" as const;

/**
 * Reusable secondary button styles
 */
export const buttonSecondary =
  "inline-flex items-center gap-2 rounded-full border border-brand-gold px-6 py-3 font-semibold text-brand-cream transition duration-300 hover:-translate-y-0.5 hover:bg-brand-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold" as const;

/**
 * Utility function to combine button styles with custom classes
 */
export const getButtonClass = (
  variant: "primary" | "secondary",
  className?: string,
) => {
  const baseClass = variant === "primary" ? buttonPrimary : buttonSecondary;
  return cn(baseClass, className);
};
