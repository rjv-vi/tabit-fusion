/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Day palette — кремовый, тёплый, уютный
        cream: {
          50: '#FBF7F0',
          100: '#F5EFE6',
          200: '#EDE3D2',
          300: '#DCC9A8',
          400: '#C9AC7E',
        },
        ink: {
          900: '#0E0A07',
          800: '#1B1410',
          700: '#2A2018',
          600: '#3C2E22',
          500: '#574234',
        },
        // Brand — взято из градиентной рамки логотипа
        brand: {
          rose: '#E8A09A',
          coral: '#E37862',
          ember: '#D97144',
          gold: '#C89B5A',
          bordo: '#8B2D2D',
          wine: '#6B1F1F',
        },
        // Night palette — глубокий тёплый
        night: {
          950: '#0A0705',
          900: '#0E0A07',
          800: '#15100B',
          700: '#1F1812',
          600: '#2B211A',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Italiana"', '"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Fluid типографика
        'fluid-xs': 'clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)',
        'fluid-sm': 'clamp(0.875rem, 0.8rem + 0.3vw, 1rem)',
        'fluid-base': 'clamp(1rem, 0.9rem + 0.4vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 1rem + 0.5vw, 1.375rem)',
        'fluid-xl': 'clamp(1.5rem, 1.2rem + 1vw, 2rem)',
        'fluid-2xl': 'clamp(2rem, 1.5rem + 2vw, 3rem)',
        'fluid-3xl': 'clamp(2.5rem, 1.8rem + 3vw, 4.5rem)',
        'fluid-4xl': 'clamp(3rem, 2rem + 5vw, 7rem)',
        'fluid-5xl': 'clamp(4rem, 2.5rem + 8vw, 12rem)',
      },
      animation: {
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float-slow': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'gradient-brand': 'linear-gradient(135deg, #E8A09A 0%, #E37862 25%, #D97144 50%, #C89B5A 75%, #8B2D2D 100%)',
        'gradient-radial': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
