import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: { keel: { void: "#0B0D10", lime: "#B6FF3B", ash: "#9AA3B2", red: "#FF5C5C" } },
      fontFamily: { sans: ["var(--font-sans)"], mono: ["var(--font-mono)"] },
    },
  },
  plugins: [],
};
export default config;
