/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        beige: {
          50: '#F9F7F0',
          100: '#F5F0E1',
          200: '#EDE2C3',
          300: '#E5D4A5',
          400: '#DDC687',
          500: '#D5B869',
          600: '#AA9354',
          700: '#806E3F',
          800: '#55492A',
          900: '#2B2515',
        },
        orange: {
          50: '#FFF4F0',
          100: '#FFE9E0',
          200: '#FFD3C1',
          300: '#FFBCA1',
          400: '#FFA682',
          500: '#FF9163',
          600: '#FF7B44',
          700: '#FF6525',
          800: '#FF4F06',
          900: '#E03D00',
        },
        primary: '#FF4000',
        secondary: '#F5F0E1',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out',
        'slide-in-right': 'slideInRight 0.8s ease-out',
        'zoom-in': 'zoomIn 1s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        zoomIn: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' }
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}