/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#EF4444",
        "background-light": "#111827",
        "background-dark": "#111827",
      },
      fontFamily: {
        display: ["Poppins", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
      },
      animation: {
        'pulse-custom': 'pulse-custom 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-slow': 'bounce 1s infinite',
        'bounce-fast': 'bounce 0.5s infinite',
      },
      keyframes: {
        'pulse-custom': {
          '50%': { opacity: '0.5' },
        }
      }
    },
  },
  plugins: [],
}