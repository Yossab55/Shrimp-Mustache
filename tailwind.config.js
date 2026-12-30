/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        shrimp: {
          bg: 'var(--bg-page)',
          surface: 'var(--bg-surface)',
          callout: 'var(--bg-callout)',
          border: 'var(--border-subtle)',
          primary: 'var(--accent-primary)',
          'primary-hover': 'var(--accent-primary-hover)',
          secondary: 'var(--accent-secondary)',
          tertiary: 'var(--accent-tertiary)',
          badgeBg: 'var(--badge-bg)',
          badgeText: 'var(--badge-text)',
          badgeBorder: 'var(--badge-border)',
          ink: 'var(--ink-primary)',
          muted: 'var(--ink-secondary)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Cairo"', 'system-ui', 'sans-serif'],
        arabic: ['"Cairo"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        shrimp: '0 8px 30px -10px rgba(232, 80, 58, 0.16)',
        'shrimp-dark': '0 10px 34px -10px rgba(0, 0, 0, 0.65)',
      },
    },
  },
  plugins: [],
};
