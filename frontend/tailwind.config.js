/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#07080c',
          900: '#0b0d13',
          850: '#10131c',
          800: '#151924',
          750: '#1b202e',
          700: '#252b3b',
        },
        crimson: {
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          950: '#2d0a16',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 36px -10px rgba(225, 29, 72, 0.45)',
        card: '0 16px 40px -20px rgba(0, 0, 0, 0.75)',
      },
    },
  },
  plugins: [],
};
