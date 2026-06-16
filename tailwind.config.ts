import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        graphite: '#1A1A1A',
        stone: '#3B3B3B',
        ash: '#E5E5E5',
        cardinal: '#8B1E1E',
        wine: '#5D1010',
        ivory: '#F8F6F2',
        gold: '#C9A227',
        'gold-deep': '#9C7A1A',
      },
      fontFamily: {
        cinzel: ['var(--font-cinzel)', 'serif'],
        cormorant: ['var(--font-cormorant)', 'serif'],
        garamond: ['var(--font-garamond)', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'widest-xl': '0.35em',
      },
      boxShadow: {
        relic: '0 30px 80px -20px rgba(0,0,0,0.65)',
        plate: '0 18px 50px -25px rgba(0,0,0,0.55)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 1.1s cubic-bezier(0.16,1,0.3,1) forwards',
        'slow-zoom': 'slow-zoom 18s ease-out forwards',
        shimmer: 'shimmer 8s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
