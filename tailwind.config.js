/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          black: '#0F0F0F',
          dark: '#1E1E1E',
          green: '#22C55E',
          silver: '#C0C0C0',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulseSlow 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.5 },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(34, 197, 94, 0.1)' },
          '50%': { boxShadow: '0 0 40px rgba(34, 197, 94, 0.2)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-premium': 'linear-gradient(135deg, #1E1E1E 0%, #2A2A2A 100%)',
        'gradient-green': 'linear-gradient(135deg, #22C55E 0%, #16A34A 100%)',
      },
      boxShadow: {
        'premium': '0 4px 20px rgba(0, 0, 0, 0.3), 0 0 40px rgba(34, 197, 94, 0.02)',
        'premium-hover': '0 8px 30px rgba(0, 0, 0, 0.4), 0 0 60px rgba(34, 197, 94, 0.05)',
        'glow-green': '0 0 30px rgba(34, 197, 94, 0.1)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}