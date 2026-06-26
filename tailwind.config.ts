import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        noir: "#172B36",
        nocturnal: "#114C5A",
        forsythia: "#FFC801",
        saffron: "#FF9932",
        mint: "#D9E8E2",
        arctic: "#F1F6F4",
      },
      fontFamily: {
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
      transitionTimingFunction: {
        "ease-out-hover": "cubic-bezier(0.16, 1, 0.3, 1)",
        "ease-layout": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      transitionDuration: {
        hover: "180ms",
        layout: "350ms",
      },
      keyframes: {
        "fade-slide-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "spin-reverse-slow": {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.04)" },
        },
      },
      animation: {
        "fade-slide-up": "fade-slide-up 600ms cubic-bezier(0.16,1,0.3,1) forwards",
        "spin-slow": "spin-slow 18s linear infinite",
        "spin-reverse-slow": "spin-reverse-slow 24s linear infinite",
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
