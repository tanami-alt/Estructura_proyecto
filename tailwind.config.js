/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      colors: {
        coffee: {
          900: '#3b241b',
          800: '#4a2f23',
          700: '#5b3a2b',
          200: '#e7d6cd',
          100: '#f2e7e1',
        },
        cream: {
          50: '#f7f1ee',
        },
        text: {
          900: '#2a201d',
          700: '#5a4e49',
        },
        success: '#35b46d',
        danger: '#e46b6b',
        warning: '#f0b45a',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

