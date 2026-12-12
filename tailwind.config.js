/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#123128',
        forest2: '#1B4438',
        sand: '#EFE9DC',
        sand2: '#E2D9C6',
        copper: '#B4693C',
        copper2: '#8E4F2B',
        sage: '#6E7F74',
      },
      fontFamily: {
        display: ['"Noto Kufi Arabic"', 'sans-serif'],
        sans: ['Tajawal', 'system-ui', 'sans-serif'],
      },
      maxWidth: { wrap: '1080px' },
      borderRadius: { xs: '2px' },
    },
  },
  plugins: [],
};
