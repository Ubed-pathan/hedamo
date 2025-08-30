/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-manrope)', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        brand: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
        surface: {
          DEFAULT: '#ffffff',
          dark: '#0b1220',
        },
      },
      boxShadow: {
        card: '0 2px 10px rgba(2,6,23,0.06), 0 12px 24px rgba(2,6,23,0.06)',
        glow: '0 0 0 1px rgba(139,92,246,0.15), 0 8px 30px rgba(139,92,246,0.25)',
      },
      borderRadius: {
        xl: '1rem',
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(1200px 600px at 10% -10%, rgba(124,58,237,0.18), transparent 60%), radial-gradient(900px 600px at 90% 10%, rgba(99,102,241,0.18), transparent 60%)',
      },
    },
  },
  plugins: [],
};
