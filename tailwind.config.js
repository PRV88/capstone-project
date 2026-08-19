/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bw-dark':    '#111827',
        'bw-darker':  '#0d1117',
        'bw-card':    '#1a2130',
        'bw-border':  '#2d3748',
        'bw-muted':   '#9ca3af',
        'bw-accent':  '#3b82f6',
        'bw-orange':  '#f97316',
        'bw-green':   '#22c55e',
      },
      fontFamily: {
        sans: ['-apple-system', '"Segoe UI"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
