import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        theme: {
          DEFAULT: "#ff6a16",
          dark: "#e65907",
          light: "#ff823d",
          muted: "rgba(255, 106, 22, 0.15)",
        },
        dark: {
          DEFAULT: "#0a0a0a",
          2: "#141414",
          3: "#101010",
          4: "#1c1919",
          5: "#202020",
          6: "#262626",
          7: "#111111",
        },
        borderMuted: "rgba(255, 255, 255, 0.09)",
        textMuted: "rgba(255, 255, 255, 0.75)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
        display: ["var(--font-display)", "DM Sans", "sans-serif"],
      },
      boxShadow: {
        "theme-glow": "0 0 40px rgba(255, 106, 22, 0.35)",
        "card-glow": "0 0 30px rgba(0, 0, 0, 0.5)",
      },
      animation: {
        marquee: "marquee 25s linear infinite",
        "marquee-reverse": "marquee-reverse 25s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
