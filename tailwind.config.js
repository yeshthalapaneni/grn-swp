/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#2D5016',
          light: '#3d6b1f',
          dark: '#1e3610',
        },
        amber: {
          DEFAULT: '#8B6914',
          light: '#a67e1a',
          dark: '#6b510f',
        },
        green: {
          DEFAULT: '#4A7C2F',
          light: '#5a9439',
          dark: '#3a6225',
        },
        cream: {
          DEFAULT: '#F5F0E8',
          dark: '#EDE8DC',
        },
        surface: '#EDE8DC',
        bark: '#1C1C1C',
        moss: '#6B8C3E',
        earth: '#8B7355',
        sage: '#9CAF88',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 15px rgba(45, 80, 22, 0.08)',
        card: '0 4px 20px rgba(45, 80, 22, 0.10)',
        hover: '0 8px 30px rgba(45, 80, 22, 0.15)',
      },
    },
  },
  plugins: [],
}
