/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          50: 'rgb(var(--brand-sky-rgb) / <alpha-value>)',
          100: 'rgb(var(--brand-sky-soft-rgb) / <alpha-value>)',
          200: 'rgb(var(--brand-sky-border-rgb) / <alpha-value>)',
          300: 'rgb(var(--brand-success-soft-rgb) / <alpha-value>)',
          400: 'rgb(var(--brand-success-rgb) / <alpha-value>)',
          500: 'rgb(var(--brand-success-rgb) / <alpha-value>)',
          600: 'rgb(var(--brand-primary-rgb) / <alpha-value>)',
          700: 'rgb(var(--brand-primary-dark-rgb) / <alpha-value>)',
          800: 'rgb(var(--brand-primary-deep-rgb) / <alpha-value>)',
          900: 'rgb(var(--brand-primary-rgb) / <alpha-value>)',
          950: 'rgb(var(--brand-primary-deep-rgb) / <alpha-value>)',
        },
        teal: {
          50: 'rgb(var(--brand-sky-rgb) / <alpha-value>)',
          100: 'rgb(var(--brand-sky-soft-rgb) / <alpha-value>)',
          200: 'rgb(var(--brand-sky-border-rgb) / <alpha-value>)',
          300: 'rgb(var(--brand-success-soft-rgb) / <alpha-value>)',
          400: 'rgb(var(--brand-success-rgb) / <alpha-value>)',
          500: 'rgb(var(--brand-success-rgb) / <alpha-value>)',
          600: 'rgb(var(--brand-success-rgb) / <alpha-value>)',
          700: 'rgb(var(--brand-primary-dark-rgb) / <alpha-value>)',
          800: 'rgb(var(--brand-primary-deep-rgb) / <alpha-value>)',
          900: 'rgb(var(--brand-primary-rgb) / <alpha-value>)',
          950: 'rgb(var(--brand-primary-deep-rgb) / <alpha-value>)',
        },
        sky: {
          50: 'rgb(var(--brand-sky-soft-rgb) / <alpha-value>)',
          100: 'rgb(var(--brand-sky-rgb) / <alpha-value>)',
          200: 'rgb(var(--brand-sky-border-rgb) / <alpha-value>)',
        },
        amber: {
          400: 'rgb(var(--brand-sun-light-rgb) / <alpha-value>)',
          500: 'rgb(var(--brand-sun-rgb) / <alpha-value>)',
          600: 'rgb(var(--brand-sun-dark-rgb) / <alpha-value>)',
        },
        slate: {
          50: 'rgb(var(--brand-sky-rgb) / <alpha-value>)',
          100: 'rgb(var(--brand-sky-soft-rgb) / <alpha-value>)',
          200: 'rgb(var(--brand-sky-border-rgb) / <alpha-value>)',
          900: 'rgb(var(--brand-text-rgb) / <alpha-value>)',
        },
        solar: {
          50: 'rgb(var(--brand-sky-rgb) / <alpha-value>)',
          100: 'rgb(var(--brand-sky-soft-rgb) / <alpha-value>)',
          200: 'rgb(var(--brand-sky-border-rgb) / <alpha-value>)',
          300: 'rgb(var(--brand-success-soft-rgb) / <alpha-value>)',
          400: 'rgb(var(--brand-success-rgb) / <alpha-value>)',
          500: 'rgb(var(--brand-success-rgb) / <alpha-value>)',
          600: 'rgb(var(--brand-success-rgb) / <alpha-value>)',
          700: 'rgb(var(--brand-primary-dark-rgb) / <alpha-value>)',
          800: 'rgb(var(--brand-primary-deep-rgb) / <alpha-value>)',
          900: 'rgb(var(--brand-primary-rgb) / <alpha-value>)',
          950: 'rgb(var(--brand-primary-deep-rgb) / <alpha-value>)',
        },
        sun: {
          400: 'rgb(var(--brand-sun-light-rgb) / <alpha-value>)',
          500: 'rgb(var(--brand-sun-rgb) / <alpha-value>)',
          600: 'rgb(var(--brand-sun-dark-rgb) / <alpha-value>)',
        },
        dark: {
          800: '#1e293b',
          850: '#172033',
          900: 'rgb(var(--brand-text-rgb) / <alpha-value>)',
          950: '#020617',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-emerald': '0 0 25px -5px rgba(11, 61, 46, 0.3)',
        'glow-amber': '0 0 25px -5px rgba(245, 158, 11, 0.3)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin-slow 9s linear infinite',
        'fade-in': 'fade-in 0.25s ease-out both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(-6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      }
    },
  },
  plugins: [],
}
