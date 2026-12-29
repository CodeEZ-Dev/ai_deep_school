/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        brand: {
          50: '#f3f1ff',
          100: '#e9e4ff',
          200: '#d5ccff',
          300: '#b7a6ff',
          400: '#9278ff',
          500: '#7453ff',
          600: '#6340f5',
          700: '#532ee0',
          800: '#4527b8',
          900: '#392295',
          950: '#1f1356',
        },
        midnight: {
          950: '#0a0b14',
          900: '#0f1120',
          850: '#131528',
          800: '#181a30',
          750: '#1e213b',
          700: '#252947',
        },
        accent: {
          50: '#ecfdf5',
          100: '#d1fae5',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(15, 23, 42, 0.14), 0 4px 12px -4px rgba(15, 23, 42, 0.08)',
        card: '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)',
        glow: '0 0 24px -4px rgba(116, 83, 255, 0.35)',
      },
    },
  },
  plugins: [],
};
