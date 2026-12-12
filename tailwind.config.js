/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111110',
        paper: '#FAFAF7',
        accent: '#1F5F5B',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      maxWidth: { frame: '1440px' },
      borderRadius: { none: '0' },
      boxShadow: { none: 'none' },
    },
  },
  plugins: [],
};
