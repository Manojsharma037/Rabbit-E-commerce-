/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",               // main HTML file
    "./src/**/*.{js,ts,jsx,tsx}", // all files inside src folder
  ],
  theme: {
    extend: {
      colors:{
        "rabbit-red": "#ea2e0e",
      },
    },
  },
  plugins: [],
}


