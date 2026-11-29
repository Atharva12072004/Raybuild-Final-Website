import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./config/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "Plus Jakarta Sans", "sans-serif"],
        sans: ["var(--font-sans)", "DM Sans", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      colors: {
        obsidian: "#0B1117",
        solar: {
          50: "#FFFDF5",
          100: "#FEF6D8",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
        },
        construction: {
          50: "#F3F7FA",
          100: "#E4EDF4",
          500: "#0284C7",
          700: "#243B53",
          800: "#172A3A",
          900: "#0F1E2E",
        },
      },
    },
  },
  plugins: [],
};

export default config;
