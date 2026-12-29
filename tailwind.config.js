/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fdf5ef",
        "cream-soft": "#faf0e8",
        surface: "#ffffff",
        line: "#e8dcd3",
        "line-strong": "#d5c6ba",
        ink: "#182328",
        secondary: "#4c5c63",
        muted: "#7a8990",
        teal: "#277e8d",
        "teal-dark": "#1d6370",
        "teal-soft": "#e5f2f4",
        peach: "#f6d6c8",
        "peach-strong": "#eec4b1",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
    },
  },
  plugins: [],
};
