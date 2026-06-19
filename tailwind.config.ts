import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#06060B",
        "ink-soft": "#090A12",
        "ink-panel": "#101019",
        coin: "#F5B335",
        action: "#9EFF38"
      }
    }
  },
  plugins: []
};

export default config;
