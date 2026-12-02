// tailwind.config.cjs
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ivory: '#F5F0E8',
        espresso: '#21140E',
        orange: {
          DEFAULT: '#F05A16',
          hover: '#D84B0B',
        },
        sand: '#E8DED1',
        primary: '#F05A16',
        accent: '#21140E',
      },
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        editorial: '0 20px 50px -15px rgba(33, 20, 14, 0.12)',
        'editorial-dark': '0 24px 60px -15px rgba(0, 0, 0, 0.5)',
      },
    },
  },
  plugins: [],
};
