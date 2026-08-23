import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    fontFamily: {
      sans: ["var(--font-inter)", "Montserrat", "system-ui", "sans-serif"],
      mono: ["var(--font-space-mono)", "Montserrat", "system-ui", "sans-serif"],
      display: ["var(--font-unbounded)", "Montserrat", "system-ui", "sans-serif"],
      body: ["var(--font-inter)", "Montserrat", "system-ui", "sans-serif"],
    },
    extend: {
      colors: {
        nacar: {
          bg: "#0A0910",
          bg2: "#14121F",
          bg3: "#1B1828",
          violet: "#B98CFF",
          pink: "#FF8FCF",
          cyan: "#6FE3DE",
          gold: "#FFD98F",
          text: "#F3F1F7",
          muted: "#9A93AC",
          border: "rgba(243,241,247,0.08)",
        },
      },
    },
  },
  plugins: [],
};

export default config;
