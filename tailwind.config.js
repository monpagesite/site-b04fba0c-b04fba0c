/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A0A0A',
        secondary: '#1A1A1A',
        accent: '#39FF14',
        danger: '#FF4500',
        surface: '#151515',
        text: '#F5F5F5',
        'text-muted': '#888888',
        border: '#2A2A2A',
      },
      fontFamily: {
        heading: ['"Black Ops One"', 'cursive'],
        body: ['Sarabun', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.03em',
        tight: '-0.02em',
      },
      lineHeight: {
        tight: '0.95',
      },
      boxShadow: {
        'neon': '6px 6px 0 #39FF14',
        'neon-hover': '8px 8px 0 #39FF14',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'reveal': 'reveal 0.7s ease-out forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(2rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(2rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
