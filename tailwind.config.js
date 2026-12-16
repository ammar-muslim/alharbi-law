/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1B1A17',
        paper: '#F8F5EE',
        accent: '#91653D',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      maxWidth: { frame: '1440px' },
      boxShadow: { soft: '0 18px 40px -24px rgba(23,61,54,0.32)' },
    },
  },
  plugins: [],
};
