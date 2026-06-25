/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: '#080810',
        surface: '#0f0f1a',
        border: '#1c1c2e',
        accent: '#6d5efc',
        'accent-2': '#d946ef',
        muted: '#6b7280',
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, #6d5efc, #d946ef)',
      },
      animation: {
        blink: 'blink 1s step-end infinite',
        pulse2: 'pulse2 2s ease-in-out infinite',
      },
      keyframes: {
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0 } },
        pulse2: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.3 } },
      },
    },
  },
  plugins: [],
};
