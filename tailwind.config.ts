import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        indigo: {
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
        },
        purple: {
          400: "#c084fc",
          500: "#a855f7",
        },
        slate: {
          900: "#0f172a",
          950: "#020617",
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'pulse-slow': 'pulse-slow 8s infinite ease-in-out',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: "0.3", transform: "scale(1)" },
          '50%': { opacity: "0.5", transform: "scale(1.05)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
