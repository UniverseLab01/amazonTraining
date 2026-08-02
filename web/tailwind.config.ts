import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#050505",
          900: "#0a0a0a",
          800: "#141414",
          700: "#1d1d1f",
          600: "#2a2a2c",
        },
        mist: {
          50: "#f5f5f7",
          100: "#e8e8ed",
          200: "#d2d2d7",
          300: "#a1a1a6",
          400: "#86868b",
        },
        signal: "#f5f5f7",
      },
      fontFamily: {
        display: ["var(--font-display)", "PingFang TC", "Noto Sans TC", "sans-serif"],
        body: ["var(--font-body)", "PingFang TC", "Microsoft YaHei", "sans-serif"],
      },
      maxWidth: {
        content: "1120px",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.35)",
        soft: "0 2px 16px rgba(0,0,0,0.2)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "fade-in": "fade-in 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
