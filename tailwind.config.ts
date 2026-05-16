import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        anthracite: {
          50:  '#f7f7f7',
          100: '#e8e8e8',
          200: '#cfcfcf',
          300: '#a8a8a8',
          400: '#7d7d7d',
          500: '#5a5a5a',
          600: '#3f3f3f',
          700: '#2b2b2b',
          800: '#1f1f1f',
          900: '#141414',
          950: '#0a0a0a',
        },
        granite: '#5a5a5a',
        sand:    '#e8dfd3',
        sandLight: '#f4eee4',
        bronze:  '#8b6f47',
        bronzeDark: '#6b5436',
        deepred: '#7a2418',
        ink:     '#1a1a1a',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans:  ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.22em',
      },
      transitionTimingFunction: {
        'soft': 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        slowPulse: {
          '0%, 100%': { opacity: '0.45', transform: 'translateY(0)' },
          '50%':      { opacity: '1',    transform: 'translateY(4px)' },
        },
      },
      animation: {
        slowPulse: 'slowPulse 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
