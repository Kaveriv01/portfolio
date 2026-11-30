// tailwind.config.cjs
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class', // enable class strategy
  theme: {
    extend: {
      colors: {
        primary: '#8b5cf6', // purple
        accent: '#06b6d4', // cyan
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};