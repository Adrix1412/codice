/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAF6EF",
        "paper-2": "#F2ECE1",
        ink: "#211C18",
        "ink-soft": "#4A4038",
        crimson: "#C81D3F",
        "crimson-dark": "#9A1530",
        sage: "#C3D4C5",
        "sage-dark": "#5C7762",
        sky: "#C9DCEA",
        "sky-dark": "#4D7390",
        peach: "#F4D2BE",
        "peach-dark": "#B5704C",
        lilac: "#DDCBE8",
        "lilac-dark": "#7D5C95",
        butter: "#F2DFA0",
        "butter-dark": "#8C6E1F",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Work Sans", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },
      borderRadius: {
        card: "14px",
      },
      boxShadow: {
        card: "0 2px 0 0 rgba(33,28,24,0.06), 0 8px 24px -12px rgba(33,28,24,0.18)",
        stamp: "0 0 0 2px rgba(200,29,63,0.15)",
      },
    },
  },
  plugins: [],
};
