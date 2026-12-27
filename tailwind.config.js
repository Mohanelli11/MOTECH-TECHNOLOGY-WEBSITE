export default {content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        // Every colour is a CSS variable so the four site themes (src/styles/themes.css) can swap them live.
        white: 'rgb(var(--c-fg) / <alpha-value>)',
        'on-accent': 'rgb(var(--c-on-accent) / <alpha-value>)',
        navy: {
          DEFAULT: 'rgb(var(--c-bg) / <alpha-value>)',
          950: 'rgb(var(--c-bg-950) / <alpha-value>)',
          800: 'rgb(var(--c-bg-800) / <alpha-value>)',
          700: 'rgb(var(--c-bg-700) / <alpha-value>)',
          600: 'rgb(var(--c-bg-600) / <alpha-value>)',
        },
        electric: {
          DEFAULT: 'rgb(var(--c-accent) / <alpha-value>)',
          soft: 'rgb(var(--c-accent-soft) / <alpha-value>)',
        },
        tech: {
          DEFAULT: 'rgb(var(--c-accent2) / <alpha-value>)',
          soft: 'rgb(var(--c-accent2-soft) / <alpha-value>)',
        },
        silver: {
          DEFAULT: 'rgb(var(--c-silver) / <alpha-value>)',
          dark: 'rgb(var(--c-silver-dark) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgb(var(--c-accent) / 0.55)',
        'glow-green': '0 0 40px -10px rgb(var(--c-accent2) / 0.55)',
      },
      backgroundImage: {
        'silver-sheen':
          'linear-gradient(120deg, rgb(var(--c-fg)) 0%, rgb(var(--c-silver)) 40%, rgb(var(--c-silver-dark)) 60%, rgb(var(--c-fg)) 100%)',
      },
    },
  },
  plugins: [],
}