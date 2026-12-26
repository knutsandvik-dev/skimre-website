/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        obsidian: 'rgb(var(--color-bg-raw) / <alpha-value>)',
        charcoal: 'rgb(var(--color-surface-raw) / <alpha-value>)',
        surface2: 'rgb(var(--color-surface-2-raw) / <alpha-value>)',
        ink: 'rgb(var(--color-fg-raw) / <alpha-value>)',
        muted: 'rgb(var(--color-muted-raw) / <alpha-value>)',
        hairline: 'rgb(var(--color-border-raw) / <alpha-value>)',
        amber: 'rgb(var(--color-accent-raw) / <alpha-value>)',
        silver: 'rgb(var(--color-silver-raw) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Newsreader', 'ui-serif', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        editorial: '1240px',
      },
    },
  },
  plugins: [],
};
