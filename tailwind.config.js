/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#111111',
          light: '#FFFFFF',
          muted: '#555555',
          accent: '#8C5A4C',
          border: '#E5E7EB',
          surface: '#F9FAFB',
        }
      },
      letterSpacing: {
        widest: '.2em',
        mega: '.3em',
      },
      aspectRatio: {
        '3/4': '3 / 4',
      },
      keyframes: {
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      animation: {
        kenburns: 'kenburns 12s ease-out infinite alternate',
        shimmer: 'shimmer 1.8s infinite linear',
      }
    },
  },
  plugins: [],
}