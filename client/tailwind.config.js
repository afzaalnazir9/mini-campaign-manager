/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            50: '#f0f4ff',
            100: '#e0e7ff',
          200: '#c7d2fe',
            500: '#667eea',
            600: '#5a6fd8',
            700: '#4c51bf',
          },
          secondary: {
            50: '#f8f9fa',
            100: '#e9ecef',
            500: '#6c757d',
            600: '#5a6268',
          }
        },
        fontFamily: {
          sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }
  