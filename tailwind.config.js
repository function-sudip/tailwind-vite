/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // adjust according to your files
  ],
  theme: {
    extend: {
      colors: {
        rato: 'red',
        nilo: 'blue'
      }
    },
  },
  plugins: [],
};
