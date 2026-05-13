/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      opacity: {
        2: '0.02',
        3: '0.03',
        6: '0.06',
        8: '0.08',
        12: '0.12',
        15: '0.15',
        18: '0.18',
        22: '0.22',
        88: '0.88',
        92: '0.92',
        96: '0.96',
        98: '0.98',
      },
      colors: {
        // Premium Dark Restaurant — warm black, gold, warm cream
        ink: {
          950: '#070605', // basenoir
          900: '#0A0908', // page bg
          800: '#100E0C',
          700: '#15110D', // surface
          600: '#1C1814', // surface-2
          500: '#2A241C', // border-strong
        },
        cream: {
          50: '#FAF6EC',
          100: '#EDE6D6', // body text
          200: '#D9CFB9',
          300: '#B7AC93',
          400: '#8C8472',
          500: '#5F5A4D', // muted text
        },
        gold: {
          50: '#F6E9C7',
          100: '#E8D49C',
          200: '#D8BD80',
          300: '#C9A961', // primary
          400: '#B5944A',
          500: '#9C7E3C',
          600: '#7B6230',
        },
        wine: {
          900: '#3D1414',
          800: '#5C1E1E',
          700: '#7A2A2A',
        },
      },
      fontFamily: {
        // Editorial display — Fraunces (variable, dramatic, restaurant-grade)
        display: ['"Fraunces"', '"Bodoni Moda"', 'Georgia', 'serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        // Fluid scale, без слишком больших скачков
        'fluid-xs': 'clamp(0.7rem, 0.65rem + 0.2vw, 0.8rem)',
        'fluid-sm': 'clamp(0.825rem, 0.78rem + 0.25vw, 0.95rem)',
        'fluid-base': 'clamp(0.95rem, 0.88rem + 0.35vw, 1.1rem)',
        'fluid-lg': 'clamp(1.1rem, 1rem + 0.45vw, 1.35rem)',
        'fluid-xl': 'clamp(1.35rem, 1.15rem + 0.9vw, 1.85rem)',
        'fluid-2xl': 'clamp(1.85rem, 1.5rem + 1.6vw, 2.75rem)',
        'fluid-3xl': 'clamp(2.5rem, 2rem + 2.5vw, 4.25rem)',
        'fluid-4xl': 'clamp(3.25rem, 2.4rem + 4.2vw, 6.5rem)',
        'fluid-5xl': 'clamp(4rem, 2.8rem + 6vw, 9rem)',
      },
      letterSpacing: {
        widest: '0.32em',
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-rev': 'marquee 32s linear infinite reverse',
        glow: 'glow 4s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/></svg>\")",
      },
    },
  },
  plugins: [],
};
