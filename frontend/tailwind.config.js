/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        elaan: {
          black: '#0B0908',
          charcoal: '#17110F',
          red: '#A50018',
          gold: '#D9A85B',
          ivory: '#F8EFE2',
          muted: '#B8AAA0',
        },
      },
      fontFamily: {
        heading: ['Cormorant Garamond', 'Georgia', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
