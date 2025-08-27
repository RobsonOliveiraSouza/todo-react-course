/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html", // <- importante pro Vite
    "./src/**/*.{js,ts,jsx,tsx}", // <- cobre React e TS
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
