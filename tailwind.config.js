/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#173D36',
        paper: '#F8F5EE',
        accent: '#B98758',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-body)', 'sans-serif'],
      },
      maxWidth: { frame: '1440px' },
      boxShadow: { soft: '0 18px 40px -24px rgba(22,38,59,0.35)' },
    },
  },
  plugins: [],
};
