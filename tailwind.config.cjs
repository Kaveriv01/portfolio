// tailwind.config.cjs
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        skyTint: '#EAF3FD',
        cream: '#FFFDF8',
        navy: '#0F2744',
        deepNavy: '#0C1E35',
        royalBlue: '#2563EB',
        sunYellow: '#FACC15',
        primary: '#2563EB',
        accent: '#FACC15',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        cardSoft: '0 14px 36px -12px rgba(15, 39, 68, 0.1)',
        cardHover: '0 22px 48px -14px rgba(37, 99, 235, 0.16)',
      },
    },
  },
  plugins: [],
};
