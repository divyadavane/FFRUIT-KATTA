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
        brand: {
          marigold: "#F5A623",
          amber: "#FFCE54",
          charcoal: "#2B1F12",
          cream: "#FFF8ED",
          forest: "#3D5A34",
          raspberry: "#E30B5D",
          blueberry: "#4F86F7",
          apricot: "#FBCEB1",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-sora)", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient": "linear-gradient(to bottom right, #F5A623, #FFCE54)",
      },
      borderRadius: {
        "3xl": "24px",
        "4xl": "32px",
      },
    },
  },
  plugins: [],
};
export default config;
