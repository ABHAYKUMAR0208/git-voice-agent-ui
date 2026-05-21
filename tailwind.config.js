/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: { sans: ["'Rajdhani'", "'Barlow'", "sans-serif"] },
      colors: {
        dark:         "#0d0e12",
        card:         "#13141a",
        "card-border":"rgba(255,255,255,0.06)",
        brand:        "#f5a623",
        "brand-light":"#fbbf48",
        "brand-dark": "#d4831a",
        "accent-cyan":   "#22d3ee",
        "accent-purple": "#a78bfa",
        /* light mode */
        light:        "#f5f6fa",
        "light-card": "#ffffff",
        "light-border":"rgba(0,0,0,0.08)",
        "light-text": "#1a1d2e",
        "light-muted":"#6b7280",
      },
    },
  },
  plugins: [],
};
