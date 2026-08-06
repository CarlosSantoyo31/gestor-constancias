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
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#205a86',
          600: '#1a4c73',
          700: '#143c5c',
          800: '#0e2c46',
          900: '#081c2e',
         },
         accent: {
          400: '#57cdb2',
          500: '#34bda0',
          600: '#2a9e86',
          700: '#217e6b',
         },
      },
    },
  },
  plugins: [],
};
