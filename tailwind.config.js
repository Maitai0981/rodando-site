import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff4fb',
          700: '#1d3d66',
          800: '#112b4f',
          900: '#0b1f3a',
        },
        accent: {
          500: '#f97316',
          600: '#ea580c',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 16px 38px -24px rgba(17, 43, 79, 0.42)',
      },
      backgroundImage: {
        'radial-soft': 'radial-gradient(circle at top, rgba(29, 61, 102, 0.12), transparent 45%)',
      },
    },
  },
  plugins: [forms],
}
