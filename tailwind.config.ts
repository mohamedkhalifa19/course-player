import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172B2B",
        paper: "#EFF0EA",
        panel: "#F8F8F3",
        line: "#D8D6C9",
        gold: "#C99A3E",
        teal: "#3E7C74",
        rose: "#B5573F",
      },
      fontFamily: {
        display: ["Cairo", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
        body: ["Cairo", "-apple-system", "Segoe UI", "Arial", "sans-serif"],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Consolas",
          "Liberation Mono",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};
export default config;
