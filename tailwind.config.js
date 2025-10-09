/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF8E7',
      },
      borderWidth: {
        '3': '3px',
      },
    },
  },
  plugins: [],
};
