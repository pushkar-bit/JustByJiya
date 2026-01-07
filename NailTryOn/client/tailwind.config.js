/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-black': '#050505',
        'brand-pink': '#ea388e',
        'brand-pink-light': '#ff7eb3',
        'brand-dark-gray': '#121212',
      }
    },
  },
  plugins: [],
}
