// tailwind.config.cjs
const plugin = require('tailwindcss/plugin');

module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: '#09090F',
        surface: '#11111C',
        neonPurple: '#8B5CF6',
        electricBlue: '#2563EB',
        lavender: '#C4B5FD',
        primary: '#8B5CF6',
        accent: '#2563EB',
      },
      fontFamily: {
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(139, 92, 246, 0.35), 0 0 24px -12px rgba(37, 99, 235, 0.3)',
        card: '0 20px 50px -15px rgba(0, 0, 0, 0.55)',
      },
    },
  },
  plugins: [
    plugin(function ({ addVariant }) {
      addVariant('light', '.light &');
    }),
  ],
};
