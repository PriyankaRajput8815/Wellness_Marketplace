module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  safelist: [
    "animate-successPopup"
  ],
  theme: {
    extend: {
      keyframes: {
        fadeIn: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        bounceIn: { 
          '0%': { transform: 'scale(0.5)', opacity: 0 },
          '50%': { transform: 'scale(1.1)', opacity: 1 },
          '70%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
        successPopup: {
          '0%': { transform: 'scale(0.75)', opacity: 0 },
          '50%': { transform: 'scale(1.1)', opacity: 1 },
          '70%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-out',
        bounceIn: 'bounceIn 0.5s ease-out',
        successPopup: 'successPopup 0.5s ease-out forwards',
      },
    },
  },
  plugins: [],
};
