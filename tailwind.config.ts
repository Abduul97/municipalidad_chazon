import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#FEF2F2",
          100: "#FDE8E8",
          200: "#FABCBC",
          300: "#F78F8F",
          400: "#E04545",
          500: "#C62828",
          600: "#B71C1C",
          700: "#961616",
          800: "#751111",
          900: "#540C0C",
        },
        accent: {
          50: "#E8F5E9",
          100: "#C8E6C9",
          200: "#A5D6A7",
          300: "#81C784",
          400: "#66BB6A",
          500: "#2E7D32",
          600: "#256427",
          700: "#1B5E20",
          800: "#144D19",
          900: "#0D3B12",
        },
        success: {
          50: "#E8F8EE",
          500: "#27AE60",
          600: "#1E8C4D",
        },
        error: {
          50: "#FDE8E8",
          500: "#E74C3C",
          600: "#D43A2A",
        },
        neutral: {
          50: "#FAFAF7",
          100: "#F5F5F0",
          200: "#E8E8E3",
          300: "#D6D6D0",
          400: "#BDBDB7",
          500: "#A3A39D",
          600: "#6B6B65",
          700: "#4A4A45",
          800: "#33332F",
          900: "#1E1E1B",
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        body: ['"DM Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
        "card-hover":
          "0 10px 25px rgba(198,40,40,0.10), 0 4px 10px rgba(198,40,40,0.05)",
        hero: "0 25px 50px -12px rgba(0,0,0,0.25)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in-left": "slideInLeft 0.4s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInLeft: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
