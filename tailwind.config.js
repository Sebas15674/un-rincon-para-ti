/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        night: {
          950: '#050814',
          900: '#090F24',
          800: '#101A36',
          700: '#1A274A',
        },
        gold: {
          100: '#FDF6E3',
          200: '#F7E5B7',
          300: '#EED089',
          400: '#E3B95F',
          500: '#C9983E',
          600: '#9F7428',
        },
        ivory: {
          50: '#FCFBF8',
          100: '#F5F1E8',
          200: '#DDD5C7',
          300: '#B5AC9D',
        },
      },
      boxShadow: {
        glow: '0 0 32px -6px rgba(238, 208, 137, 0.25)',
        'glow-soft': '0 0 48px -12px rgba(227, 185, 95, 0.18)',
        glass: '0 12px 40px -12px rgba(2, 5, 16, 0.7)',
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.85)' },
          '50%': { opacity: '0.9', transform: 'scale(1.15)' },
        },
        flicker: {
          '0%, 100%': { opacity: '0.88', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
      },
      animation: {
        twinkle: 'twinkle var(--twinkle-duration, 4s) ease-in-out infinite',
        flicker: 'flicker 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
