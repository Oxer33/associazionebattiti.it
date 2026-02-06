import type { Config } from "tailwindcss";

// =============================================================================
// DESIGN SYSTEM - Associazione Battiti
// Palette: Bianco, Rosa, Terracotta
// Font: Inter (body), Plus Jakarta Sans (headings)
// =============================================================================
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // --- COLORI PERSONALIZZATI ---
      colors: {
        // Rosa principale
        rosa: {
          50: "#fef2f2",
          100: "#fde6e6",
          200: "#fbd0d0",
          300: "#f7a8a8",
          400: "#f07575",
          500: "#e54545",
          600: "#d12828",
          700: "#b01e1e",
          800: "#911c1c",
          900: "#791d1d",
          950: "#420a0a",
        },
        // Terracotta
        terracotta: {
          50: "#fdf5ef",
          100: "#fbe8d9",
          200: "#f6cdb2",
          300: "#f0ab80",
          400: "#e8824d",
          500: "#e2642b",
          600: "#d44c21",
          700: "#b0391d",
          800: "#8c2f1f",
          900: "#71291c",
          950: "#3d120d",
        },
        // Colore principale del brand (rosso Battiti)
        battiti: {
          50: "#fff1f1",
          100: "#ffe1e1",
          200: "#ffc7c7",
          300: "#ffa0a0",
          400: "#ff6b6b",
          500: "#f83b3b",
          600: "#e51d1d",
          700: "#c11414",
          800: "#a01414",
          900: "#841818",
          950: "#480707",
        },
      },
      // --- FONT PERSONALIZZATI ---
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      // --- ANIMAZIONI ---
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-in-up": "fadeInUp 0.6s ease-out forwards",
        "slide-in-left": "slideInLeft 0.6s ease-out forwards",
        "slide-in-right": "slideInRight 0.6s ease-out forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        heartbeat: "heartbeat 1.5s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(30px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "14%": { transform: "scale(1.1)" },
          "28%": { transform: "scale(1)" },
          "42%": { transform: "scale(1.1)" },
          "70%": { transform: "scale(1)" },
        },
      },
      // --- SPACING E BORDER RADIUS ---
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      // --- BACKDROP BLUR PER GLASSMORPHISM ---
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
