/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'eco-green': '#15803D',
        'eco-dark-green': '#2D5016',
        'eco-light-green': '#6B9B7A',
        'eco-sage': '#9CAF88',
        'earth-brown': '#8B6F47',
        'warm-beige': '#F5E6D3',
        'soft-cream': '#FAF8F5',
        'nature-teal': '#5B8A7A',
        'forest-green': '#3D6B4F',
        'accent-gold': '#D4A574',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'base': '18px',
        'lg': '20px',
        'xl': '24px',
        '2xl': '28px',
        '3xl': '32px',
        '4xl': '40px',
        '5xl': '48px',
      },
    },
  },
  plugins: [],
}

