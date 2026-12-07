import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080909",
        panel: "#111312",
        gold: "#c7a365",
        ember: "#a9533c",
        mist: "#a6aea7",
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        sigil: "0 0 0 1px rgba(199,163,101,.16), 0 24px 80px rgba(0,0,0,.38)",
      },
    },
  },
  plugins: [],
};

export default config;
