import { cn } from "@/lib/utils";

export const buttonBase =
  "inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium tracking-[0.04em] transition-all duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" as const;

/**
 * Reusable primary button styles
 */
export const buttonPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand-button hover:bg-brand-buttonHover px-7 py-3 text-sm font-semibold tracking-[0.04em] text-brand-navy hover:text-white shadow-[0_6px_20px_-4px_rgba(28,42,74,0.22)] hover:shadow-[0_10px_28px_-4px_rgba(28,42,74,0.3)] transition-all duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-button border border-brand-buttonHover/70" as const;

/**
 * Reusable secondary button styles
 */
export const buttonSecondary =
  "inline-flex items-center justify-center gap-2 rounded-full border border-brand-gold/80 px-7 py-3 text-sm font-medium tracking-[0.04em] text-brand-cream transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-brand-gold/15 hover:border-brand-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold" as const;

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
