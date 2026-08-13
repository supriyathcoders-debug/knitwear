/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          900: '#121212', // Deep charcoal / ink black
          800: '#1a1a1a',
          700: '#2d2d2d',
        },
        accent: {
          500: '#c5a059', // Warm gold / brass
          600: '#b08d4b',
        },
        light: {
          100: '#f9f6f0', // Cream
          200: '#f0ebd8',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
