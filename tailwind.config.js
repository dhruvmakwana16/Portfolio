/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#0B0E14',
          soft: '#12161F',
          line: '#1E2330',
        },
        paper: {
          DEFAULT: '#F6F7FB',
          soft: '#FFFFFF',
          line: '#E4E7EF',
        },
        ink: {
          DEFAULT: '#E6E9F0',
          muted: '#8890A6',
          dark: '#12161F',
          darkmuted: '#5B6172',
        },
        accent: {
          blue: '#5B8CFF',
          amber: '#F5A623',
          green: '#3DDC97',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(rgba(91,140,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(91,140,255,0.06) 1px, transparent 1px)',
        'grid-light':
          'linear-gradient(rgba(18,22,31,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(18,22,31,0.05) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '40px 40px',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(91,140,255,0.35)',
        glowAmber: '0 0 30px -8px rgba(245,166,35,0.35)',
      },
      keyframes: {
        blink: {
          '0%, 49%': { opacity: 1 },
          '50%, 100%': { opacity: 0 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        blink: 'blink 1s step-start infinite',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
