import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'bubble-user': '#2A1E10',
        'bubble-ai':   '#1E1812',
        'bubble-fate': '#231808',
        'fate-accent': '#8B6914',
        'fate-text':   '#F0D8B5',
        'anon-text':   '#6B5843',
        'system-msg':  '#4A3826',
        'gold-glow':   '#C68639',
      },
      borderRadius: {
        'bubble':    '18px',
        'bubble-sm': '10px',
        'input':     '24px',
      },
      fontFamily: {
        'thai': ['var(--font-sarabun)', 'Sarabun', 'sans-serif'],
      },
      fontSize: {
        'xs':   ['13px', { lineHeight: '1.6' }],
        'sm':   ['15px', { lineHeight: '1.6' }],
        'base': ['18px', { lineHeight: '1.7' }],
        'lg':   ['20px', { lineHeight: '1.6' }],
        'xl':   ['24px', { lineHeight: '1.4' }],
        '2xl':  ['30px', { lineHeight: '1.3' }],
        '3xl':  ['40px', { lineHeight: '1.2' }],
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
        '600': '600ms',
      },
      keyframes: {
        'fade-in-up': {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-down': {
          '0%':   { opacity: '0', transform: 'translateY(-100%)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'dot-pulse': {
          '0%, 100%': { opacity: '0.25', transform: 'scale(0.8)' },
          '50%':      { opacity: '1',    transform: 'scale(1)' },
        },
        'mode-pulse': {
          '0%':   { opacity: '0.7' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 200ms ease-out forwards',
        'fade-in':    'fade-in 600ms ease-out forwards',
        'slide-down': 'slide-down 250ms ease-out forwards',
        'dot-pulse':  'dot-pulse 1.2s ease-in-out infinite',
        'mode-pulse': 'mode-pulse 200ms ease-in-out',
      },
    },
  },
  plugins: [],
};

export default config;
