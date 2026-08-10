import type { Config } from "tailwindcss";

/**
 * The signature look lives in app/globals.css (design-system component classes).
 * Tailwind provides the utility scaffolding + shared design tokens below so the
 * two stay in sync. Colors mirror the CSS custom properties in :root.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        red: { DEFAULT: "#E4002B", deep: "#B80022" },
        ink: { DEFAULT: "#121212", 2: "#1c1c1c" },
        paper: { DEFAULT: "#F4F1EA", 2: "#EAE4D8" },
        muted: { DEFAULT: "#6b675f", dark: "#a7a29a" },
      },
      fontFamily: {
        display: ["var(--font-bricolage)", "Bricolage Grotesque", "Archivo", "sans-serif"],
        serif: ["var(--font-fraunces)", "Fraunces", "Georgia", "serif"],
        sans: ["var(--font-hanken)", "Hanken Grotesk", "Inter", "sans-serif"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(.19,1,.22,1)",
      },
    },
  },
  plugins: [],
};

export default config;
