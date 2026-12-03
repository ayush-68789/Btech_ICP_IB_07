/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // SolarSense visual system: sky sections, deep-green brand actions,
        // amber solar highlights and a dedicated positive/success green.
        emerald: {
          50: '#E0F2FE',
          100: '#CDEBFA',
          200: '#A9DCF3',
          300: '#77C4E8',
          400: '#4ADE80',
          500: '#16A34A',
          600: '#0B3D2E',
          700: '#093528',
          800: '#072B21',
          900: '#052219',
          950: '#031710',
        },
        teal: {
          400: '#24845E',
          500: '#176A4C',
          600: '#0F523D',
          700: '#0B4434',
          800: '#083529',
          900: '#05271F',
        },
        success: {
          DEFAULT: '#16A34A',
          50: '#F0FDF4',
          100: '#DCFCE7',
          600: '#16A34A',
          700: '#15803D',
        },
        sky: {
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#77C4E8',
        },
        solar: {
          50: '#E0F2FE',
          100: '#CDEBFA',
          200: '#A9DCF3',
          300: '#77C4E8',
          400: '#4ADE80',
          500: '#16A34A',
          600: '#0B3D2E',
          700: '#093528',
          800: '#072B21',
          900: '#052219',
          950: '#031710',
        },
        sun: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        dark: {
          800: '#1e293b',
          850: '#172033',
          900: '#0f172a',
          950: '#020617',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glow-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.3)',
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
