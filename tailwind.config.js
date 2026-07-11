/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'ibm': ['"IBM Plex Sans Arabic"', 'sans-serif'],
      },
      colors: {
        'gold': '#D4AF37',
        'gold-light': '#F3E7C4',
        'dark-bg': '#1E1611',
        'brown-dark': '#2D1F16',
        'brown-light': '#C6BFB9',
        'beige': '#FDFBF7',
      },
      // 1. إضافة الخلفيات الضوئية المخصصة (Glow Effects)
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle, rgba(212, 175, 55, 0.08) 0%, rgba(30, 22, 17, 0) 70%)',
        'radial-glow-strong': 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, rgba(30, 22, 17, 0) 60%)',
      },
      // 2. إضافة حركات الـ CSS للتأثيرات البصرية المستمرة
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      },
      animation: {
        'float': 'float 5s ease-in-out infinite',
        'glow': 'glow 4s ease-in-out infinite',
        'fadeIn': 'fadeIn 0.4s ease-out forwards',
      }
    },
  },
  plugins: [],
}