/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0b1018',
        panel: '#151e2b',
        line: '#2a394d',
        muted: '#9aa8ba',
        accent: '#8bb7ff',
      },
      boxShadow: {
        panel: '0 24px 80px rgba(0,0,0,.28)',
      },
    },
  },
  plugins: [],
}
