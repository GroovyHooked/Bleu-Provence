import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

export default {
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx,mdx}"],
  prefix: "",
  theme: {
    screens: {
      xs: "361px", // 360px
      "xs-xs": "385px",
      "xs-sm": "480px",
      "sm-sm": "520px",
      sm: "640px",
      md: "768px",
      "md-lg": "900px",
      lg: "1024px",
      "lg-xl": "1091px",
      xl: "1280px",
      "2xl": "1536px",
    },
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Lato", "Inter", "sans-serif"], //
        display: ["Playfair Display", "serif"], //
        josefin: ["Josefin Sans", "sans-serif"], //
        architects: ["Architects Daughter", "sans-serif"], //
        // zilla: ["Zilla Slab", "serif"],
        // archivo_Black: ["Archivo Black", "sans-serif"],
        // nunito: ["Nunito Sans", "sans-serif"],
        // quicksand: ["Quicksand", "sans-serif"],
        // varela: ["Varela Round", "sans-serif"],
        // shadows: ["Shadows Into Light Two", "cursive"],
        // mansalva: ["Mansalva", "sans-serif"],
        // rainbow: ["Over the Rainbow", "cursive"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        brand: {
          navy: "hsl(var(--brand-navy))",
          gold: "hsl(var(--brand-gold))",
          beige: "hsl(var(--brand-beige))",
          cream: "hsl(var(--brand-cream))",
          button: "hsl(var(--brand-button))",
          buttonHover: "hsl(var(--brand-button-hover))",
          header: "#5D83C6", //  "#6c8ebf", #5D83C6 #5776B3
          headerText: "#bccbf4",
        },

        // 🎨 Palette additionnelle Bleu Provence
        bleuProvence: {
          navy: "#1E3A8A",
          gold: "#B8860B",
          goldAccessible: "#9A6B16",
          beige: "#F5F0E6",
          cream: "#FAF9F7",
          subtitle: "#99664c",
        },
      },

      boxShadow: {
        editorial: "0 10px 34px -10px rgba(28, 42, 74, 0.08)",
        "editorial-hover": "0 18px 42px -12px rgba(28, 42, 74, 0.14)",
      },

      // ✨ Styles de texte personnalisés
      fontWeight: {
        emphasis: "600",
        highlight: "700",
      },

      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "topbar-nudge": {
          "0%": { transform: "translateX(0)" },
          "18%": { transform: "translateX(-32px)" },
          "34%": { transform: "translateX(8px)" },
          "44%": { transform: "translateX(0)" },
          "54%": { transform: "translateX(0)" },
          "72%": { transform: "translateX(-24px)" },
          "88%": { transform: "translateX(6px)" },
          "100%": { transform: "translateX(0)" },
        },
        "topbar-hand-swipe": {
          "0%": { transform: "translateX(0) rotate(0deg)" },
          "18%": { transform: "translateX(-4px) rotate(-10deg)" },
          "34%": { transform: "translateX(2px) rotate(4deg)" },
          "44%": { transform: "translateX(0) rotate(0deg)" },
          "54%": { transform: "translateX(0) rotate(0deg)" },
          "72%": { transform: "translateX(-3px) rotate(-8deg)" },
          "88%": { transform: "translateX(2px) rotate(4deg)" },
          "100%": { transform: "translateX(0) rotate(0deg)" },
        },
        "topbar-hint": {
          "0%": { opacity: "0", transform: "translateY(-4px)" },
          "8%": { opacity: "1", transform: "translateY(0)" },
          "90%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(-4px)" },
        },
        "scroll-line": {
          "0%": { transform: "scaleY(0)", transformOrigin: "top", opacity: "0.2" },
          "45%": { transform: "scaleY(1)", transformOrigin: "top", opacity: "0.9" },
          "55%": { transform: "scaleY(1)", transformOrigin: "bottom", opacity: "0.9" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom", opacity: "0.2" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.8s ease-out forwards",
        "fade-in": "fade-in 1s ease-out forwards",
        "topbar-nudge": "topbar-nudge 2.6s ease-in-out 1",
        "topbar-hand-swipe": "topbar-hand-swipe 2.6s ease-in-out 1",
        "topbar-hint": "topbar-hint 5s ease-in-out forwards",
        "scroll-line": "scroll-line 2.4s cubic-bezier(0.65, 0, 0.35, 1) infinite",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),

    // 🧩 Plugin pour classes utilitaires personnalisées
    plugin(function ({ addUtilities }) {
      const newUtilities = {
        ".text-primary": {
          color: "#1E3A8A",
          fontWeight: "600",
        },
        ".text-accent": {
          color: "#B8860B",
          fontWeight: "600",
        },
        ".text-highlight": {
          color: "#B8860B",
          fontWeight: "700",
          letterSpacing: "0.02em",
        },
        ".text-neutral": {
          color: "#1F2937",
          fontWeight: "600",
        },
        ".text-header": {
          color: "#5D83C6",
          fontWeight: "600",
        },
      };
      addUtilities(newUtilities);
    }),
  ],
} satisfies Config;
