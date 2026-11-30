/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F2EDE4',
        paper: '#F8F4EC',
        brand: '#8C6B4F',
        branddark: '#76583F',
        ink: '#1D2625',
        navy: '#011126',
        slate: '#5E778C',
        textile: '#8C0335',
        decorative: '#BFB304',
        painting: '#F2A341',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      boxShadow: {
        card: '0 18px 40px -24px rgba(29, 38, 37, 0.45)',
        float: '0 24px 60px -20px rgba(1, 17, 38, 0.55)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.985)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        sweep: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(400%)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both',
        fadeIn: 'fadeIn 0.4s ease both',
        scaleIn: 'scaleIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        ticker: 'ticker 38s linear infinite',
        sweep: 'sweep 1.6s linear infinite',
      },
    },
  },
  plugins: [],
}
