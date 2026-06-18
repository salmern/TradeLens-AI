/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0c',
        card: 'rgba(255, 255, 255, 0.03)',
        border: 'rgba(255, 255, 255, 0.1)',
        primary: '#3b82f6',
        secondary: '#a855f7',
        accent: '#f43f5e',
      },
      backgroundImage: {
        'gradient-premium': 'linear-gradient(135deg, #0a0a0c 0%, #1a1a2e 100%)',
      },
    },
  },
  plugins: [],
}
