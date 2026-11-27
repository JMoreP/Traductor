/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Nunito', 'system-ui', 'sans-serif'],
        rounded: ['Nunito', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        themeA: {
          bg: '#FFFFFF',
          soft: '#FBF9FE',
          card: '#F6F0FD',
          primary: '#7C3AED',
          primaryLight: '#E9D5FF',
          accent: '#A855F7',
          dark: '#1E1035',
        },
        themeB: {
          bg: '#F8FAFC',
          soft: '#F0FDF4',
          card: '#E6F9F2',
          primary: '#0D9488',
          primaryLight: '#CCFBF1',
          accent: '#F59E0B',
          dark: '#0F2922',
        },
        themeC: {
          bg: '#FFFDF9',
          soft: '#FFF7ED',
          card: '#FFEDE5',
          primary: '#0284C7',
          primaryLight: '#E0F2FE',
          accent: '#F97316',
          dark: '#1E1B18',
        }
      },
      boxShadow: {
        'soft': '0 8px 30px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 14px 40px rgba(0, 0, 0, 0.06)',
        '3d-purple': '0 6px 0 #6D28D9',
        '3d-teal': '0 6px 0 #0F766E',
        '3d-blue': '0 6px 0 #0369A1',
        '3d-amber': '0 6px 0 #D97706',
        '3d-orange': '0 6px 0 #EA580C',
      }
    },
  },
  plugins: [],
}
