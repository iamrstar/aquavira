/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        aquavira: {
          navy: '#0A1156',
          deep: '#050830',
          royal: '#13207A',
          cyan: '#18B4E8',
          ice: '#7EE0FF',
          mist: '#EBF8FD',
          yellow: '#F5D000',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
