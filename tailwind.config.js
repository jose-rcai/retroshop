/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Retro neon palette
        'neon-purple': '#B026FF',
        'neon-cyan': '#00F0FF',
        'neon-magenta': '#FF10F0',
        'neon-pink': '#FF006E',
        'neon-green': '#39FF14',
        'neon-yellow': '#FFFF00',

        // Dark backgrounds
        'dark-bg': '#0A0E27',
        'dark-panel': '#1A1F3A',
        'dark-card': '#252A4A',

        // CRT glow
        'glow-purple': 'rgba(176, 38, 255, 0.5)',
        'glow-cyan': 'rgba(0, 240, 255, 0.5)',
      },
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'cursive'],
        'retro': ['VT323', 'monospace'],
        'cyber': ['Orbitron', 'sans-serif'],
      },
      boxShadow: {
        'neon-purple': '0 0 10px #B026FF, 0 0 20px #B026FF, 0 0 30px #B026FF',
        'neon-cyan': '0 0 10px #00F0FF, 0 0 20px #00F0FF, 0 0 30px #00F0FF',
        'neon-magenta': '0 0 10px #FF10F0, 0 0 20px #FF10F0, 0 0 30px #FF10F0',
        'inner-glow': 'inset 0 0 20px rgba(176, 38, 255, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'flicker': 'flicker 2s linear infinite',
        'scan': 'scan 8s linear infinite',
        'glitch': 'glitch 0.3s ease-in-out infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '33%': { transform: 'translate(-2px, 2px)' },
          '66%': { transform: 'translate(2px, -2px)' },
        },
      },
      backgroundImage: {
        'grid-pattern': 'linear-gradient(0deg, rgba(176, 38, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(176, 38, 255, 0.1) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid': '20px 20px',
      },
    },
  },
  plugins: [],
}
