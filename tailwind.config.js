/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blush: '#F5D4DC',
        petal: '#F9E7EA',
        nude: '#DAB8A6',
        cream: '#FFF8F1',
        cocoa: '#6E4B3D',
        espresso: '#2E2420',
        charcoal: '#191616',
        rosewood: '#A8616A',
        champagne: '#F2D8BD',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 45px rgba(46, 36, 32, 0.10)',
        glow: '0 20px 60px rgba(168, 97, 106, 0.20)',
      },
      backgroundImage: {
        'beauty-radial': 'radial-gradient(circle at 20% 20%, rgba(245,212,220,.85), transparent 28%), radial-gradient(circle at 80% 0%, rgba(242,216,189,.8), transparent 25%)',
      },
    },
  },
  plugins: [],
};
