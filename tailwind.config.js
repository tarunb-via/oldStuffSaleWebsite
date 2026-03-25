/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff8ef',
          100: '#fee9cf',
          200: '#fbd4a4',
          500: '#d97706',
          600: '#c2410c',
          700: '#9a3412',
          900: '#431407',
        },
        accent: {
          50: '#f3faf6',
          100: '#d8f0df',
          200: '#b8e3c1',
          500: '#4d7c5d',
          600: '#3b5d47',
          700: '#294234',
        },
        sand: {
          50: '#fffdf9',
          100: '#fbf3e7',
          200: '#f0e1ca',
          300: '#e1cba4',
        },
        ink: {
          50: '#f7f4f1',
          100: '#e6ddd4',
          200: '#c7b6a7',
          300: '#a58972',
          700: '#3c2d24',
          800: '#241813',
          900: '#16100d',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
