import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        cyber: {
          blue: "#1ba4ff",
          glow: "#5acbff"
        }
      },
      boxShadow: {
        panel: "0 10px 40px rgba(0, 0, 0, 0.45)",
        glow: "0 0 0 1px rgba(27, 164, 255, 0.28), 0 0 26px rgba(27, 164, 255, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
