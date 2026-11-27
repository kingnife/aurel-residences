/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        alabaster: '#f5f5f5',
        mist: '#eaeaea',
        muted: '#7a7a7a',
        charcoal: '#1c1c1c',
      },
      fontFamily: {
        display: ['"Inter Tight"', 'Inter', 'Helvetica Neue', 'sans-serif'],
        sans: ['Inter', 'Helvetica Neue', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '28px',
      },
      keyframes: {
        slowZoom: {
          '0%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1.12)' },
        },
        filmPan: {
          '0%': { transform: 'scale(1.04) translate3d(0,0,0)' },
          '100%': { transform: 'scale(1.14) translate3d(-1.5%,-1%,0)' },
        },
        pulseLine: {
          '0%, 100%': { opacity: '0.35', transform: 'scaleY(0.8)' },
          '50%': { opacity: '1', transform: 'scaleY(1)' },
        },
        softFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        spinSlow: {
          '100%': { transform: 'rotate(360deg)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'slow-zoom': 'slowZoom 16s ease-out forwards',
        'film-pan': 'filmPan 14s ease-out forwards',
        'pulse-line': 'pulseLine 2.4s ease-in-out infinite',
        'soft-float': 'softFloat 6s ease-in-out infinite',
        'spin-slow': 'spinSlow 22s linear infinite',
        marquee: 'marquee 35s linear infinite',
      },
    },
  },
  plugins: [],
};