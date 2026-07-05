/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark': {
          'bg': '#000000',
          'secondary': '#0a0e1a',
          'tertiary': '#141820',
          'border': '#1a1f2e',
        },
        'accent': {
          'green': '#10b981',
          'green-light': '#6ee7b7',
          'green-bright': '#34d399',
        },
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(16, 185, 129, 0.3)',
        'glow-green-lg': '0 0 40px rgba(16, 185, 129, 0.25)',
        'inner-glow': 'inset 0 0 30px rgba(16, 185, 129, 0.1)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
