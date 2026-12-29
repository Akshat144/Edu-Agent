/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f8f0e8",
        "cream-soft": "#fcf6f0",
        surface: "#ffffff",
        line: "#e5d8ce",
        "line-strong": "#d0c0b3",
        ink: "#262b2d",
        secondary: "#5a6366",
        muted: "#848d90",
        teal: "#248296",
        "teal-dark": "#1a6879",
        "teal-soft": "#e1eff2",
        peach: "#f3cbb7",
        "peach-strong": "#eab9a1",
      },
      fontFamily: {
        sans: ['"Poppins"', "system-ui", "-apple-system", "sans-serif"],
        display: ['"Questrial"', '"Poppins"', "system-ui", "sans-serif"],
        condensed: ['"Barlow Condensed"', '"Poppins"', "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};
