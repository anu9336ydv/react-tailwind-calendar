/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: {
          blue: "#3b82f6",
          teal: "#14b8a6",
          green: "#22c55e",
          red: "#ef4444",
          yellow: "#facc15",
        },
      },
    },
  },
  plugins: [],
};
