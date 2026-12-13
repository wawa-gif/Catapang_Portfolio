import type { Config } from 'tailwindcss';

export default {
  darkMode: ['selector', '[data-theme="dark-hour"]'],
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        'p3-bg': 'var(--p3-bg)',
        'p3-surface': 'var(--p3-surface)',
        'p3-surface-2': 'var(--p3-surface-2)',
        'p3-primary': 'var(--p3-primary)',
        'p3-accent': 'var(--p3-accent)',
        'p3-crimson': 'var(--p3-crimson)',
        'p3-ink': 'var(--p3-ink)',
        'p3-muted': 'var(--p3-muted)',
        'p3-border': 'var(--p3-border)',
      },
      boxShadow: {
        'p3-card': '6px 6px 0px var(--p3-shadow)',
        'p3-ribbon': '4px 4px 0px var(--p3-shadow-accent)',
      },
    },
  },
  plugins: [],
} satisfies Config;
