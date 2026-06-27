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
          50:  '#eff8ff',
          100: '#dbeffe',
          200: '#bfe3fd',
          300: '#93d2fc',
          400: '#60b7f8',
          500: '#3b97f3',
          600: '#2478e8',
          700: '#1c62d5',
          800: '#1d4fac',
          900: '#1e4488',
        },
        sky: {
          light: '#e0f2fe',
          mid:   '#bae6fd',
          strong:'#38bdf8',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
