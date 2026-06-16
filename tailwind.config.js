/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        cyber: {
          black:  '#0a0a0f',
          dark:   '#0d0d1a',
          navy:   '#0a0f2e',
          blue:   '#00d4ff',
          purple: '#7b2fff',
          pink:   '#ff2d78',
          green:  '#00ff9d',
          glow:   '#00d4ff33',
        },
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'pulse-glow':  'pulseGlow 2s ease-in-out infinite',
        'grid-scroll': 'gridScroll 20s linear infinite',
        'spin-slow':   'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px #00d4ff55' },
          '50%':      { boxShadow: '0 0 60px #00d4ffaa, 0 0 100px #7b2fff55' },
        },
        gridScroll: {
          '0%':   { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 100px' },
        },
      },
      backgroundImage: {
        'cyber-grid': 'linear-gradient(rgba(0,212,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.05) 1px, transparent 1px)',
        'hero-gradient': 'radial-gradient(ellipse at 50% 0%, #7b2fff22 0%, #0a0a0f 70%)',
      },
      backgroundSize: { 'grid': '100px 100px' },
    },
  },
  plugins: [],
}
