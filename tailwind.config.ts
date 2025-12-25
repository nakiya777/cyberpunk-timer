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
        cyber: {
          pink: "#ff00ff",
          cyan: "#00ffff",
          purple: "#9d00ff",
          dark: "#0a0a0f",
          darker: "#050508",
        },
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        "scan-line": "scan-line 3s linear infinite",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "50%": { opacity: "0.8", filter: "brightness(1.5)" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
      },
      boxShadow: {
        "cyber-pink": "0 0 20px #ff00ff, 0 0 40px #ff00ff, 0 0 60px #ff00ff",
        "cyber-cyan": "0 0 20px #00ffff, 0 0 40px #00ffff, 0 0 60px #00ffff",
        "cyber-purple": "0 0 20px #9d00ff, 0 0 40px #9d00ff, 0 0 60px #9d00ff",
      },
    },
  },
  plugins: [],
};
export default config;

