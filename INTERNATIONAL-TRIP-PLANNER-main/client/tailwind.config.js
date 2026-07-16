/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enables manual light/dark theme toggling
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f3ff',
          100: '#e1e7ff',
          200: '#c5cfff',
          300: '#9faeff',
          400: '#7084ff',
          500: '#4f46e5', // Royal Indigo
          600: '#2563eb', // Cobalt Blue
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        travel: {
          sky: '#3b82f6',
          ocean: '#1d4ed8',
          forest: '#10b981',
          sunset: '#f97316',
          amber: '#f59e0b', // Gold Amber
          sand: '#f5f5f4',
          night: '#0a0f24', // Luxury deep navy
          nightcard: '#111827',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
