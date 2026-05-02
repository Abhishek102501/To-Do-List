/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          primary: '#0a0a0f',
          secondary: '#0f0f1a',
          card: '#1a1a2e',
          border: '#2a2a3e'
        },
        accent: {
          purple: '#7c6fe0',
          teal: '#1D9E75',
          blue: '#2563eb',
          red: '#dc2626'
        }
      },
      fontFamily: {
        'syne': ['Syne', 'sans-serif'],
        'dm-sans': ['DM Sans', 'sans-serif']
      },
      animation: {
        'count-up': 'count-up 2s ease-out',
        'progress-ring': 'progress-ring 2s cubic-bezier(0.4, 0, 0.2, 1)',
        'progress-bar': 'progress-bar 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
        'fade-slide-up': 'fade-slide-up 0.6s ease-out',
        'glow': 'glow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        'count-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'progress-ring': {
          '0%': { 'stroke-dashoffset': '283' },
          '100%': { 'stroke-dashoffset': 'var(--progress-offset)' }
        },
        'progress-bar': {
          '0%': { width: '0%' },
          '100%': { width: 'var(--progress-width)' }
        },
        'fade-slide-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        'glow': {
          '0%': { 'box-shadow': '0 0 20px rgba(124, 111, 224, 0.3)' },
          '100%': { 'box-shadow': '0 0 30px rgba(124, 111, 224, 0.6)' }
        }
      }
    },
  },
  plugins: [],
}