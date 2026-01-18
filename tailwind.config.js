/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: "var(--neon)",
        neonSoft: "var(--neon-soft)",
      },
      boxShadow: {
        neon: "0 0 18px rgba(0,238,255,0.8)",
      }
    },
  },
  plugins: [],
};