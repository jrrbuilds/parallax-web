import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Golden taupe palette — change these in one place to retheme everything
        cream: "#FDFBD4",
        gold: "#D4AF37",
        khaki: "#BDB76B",
        amber: "#CE8946",
        ink: "#1A1200",
      },
      fontFamily: {
        // Display font (currently Cormorant Garamond as a placeholder serif —
        // confirm BJ Cree availability and swap if needed)
        display: ["var(--font-display)", "Georgia", "serif"],
        // Body font
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
