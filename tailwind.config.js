/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Montserrat', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        'mauve': '#e0b0ff',
        'pastel-pink-rose': '#ffa9e6',
        'blush-pink': '#ffacbe',
        'peach-fuzz': '#ffbe94',
        'soft-marigold': '#ffda74',
        'lemon-chiffon': '#f9f871',
      },
      backgroundImage: {
        'pastel-gradient': 'linear-gradient(135deg, #e0b0ff 0%, #ffa9e6 25%, #ffacbe 50%, #ffbe94 75%, #ffda74 100%)',
      }
    },
  },
  plugins: [],
};