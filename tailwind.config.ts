import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        condensed: ['var(--font-condensed)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        'p3-navy': 'var(--p3-navy)',
        'p3-dark-blue': 'var(--p3-dark-blue)',
        'p3-electric': 'var(--p3-electric)',
        'p3-bright': 'var(--p3-bright)',
        'p3-cyan': 'var(--p3-cyan)',
        'p3-light-cyan': 'var(--p3-light-cyan)',
        'p3-white': 'var(--p3-white)',
        'p3-black': 'var(--p3-black)',
        'p3-red': 'var(--p3-red)',
      },
      boxShadow: {
        'p3-hard': '6px 6px 0px #050505',
        'p3-cyan': '4px 4px 0px #00D9FF',
        'p3-red': '5px 5px 0px #FF304F',
      },
    },
  },
  plugins: [],
} satisfies Config;
