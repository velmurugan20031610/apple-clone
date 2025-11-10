/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        appleGray: "#f5f5f7",
        appleDark: "#1d1d1f",
        appleBlue: "#0071e3",
      },
    },
  },
  plugins: [],
}
