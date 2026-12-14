/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        surface: {
          light: "#F8F9FA",
          card: "#FFFFFF",
          border: "#CBD5E1",
          muted: "#F8FAFC",
        },
        ink: {
          primary: "#020617",
          secondary: "#334155",
        },
        accent: {
          teal: "#0E7490",
          amber: "#B45309",
        },
        dark: {
          bg: "#0B0F17",
          card: "#111827",
          teal: "#22D3EE",
          amber: "#F59E0B",
        },
      },
      fontFamily: {
        sans: ["\"Plus Jakarta Sans\"", "Inter", "system-ui", "sans-serif"],
        mono: ["\"JetBrains Mono\"", "ui-monospace", "monospace"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};