/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#060d10",
        surface: "#08161a",
        accent: "#00d4b4",
        muted: "#4a7a86",
        ink: "#e0eef2",
      },
      fontFamily: {
        sans: ["Sora", "sans-serif"],
        mono: ['"DM Mono"', "monospace"],
      },
    },
  },
  plugins: [],
};
