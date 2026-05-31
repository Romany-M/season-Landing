import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#F97316',
          'orange-dark': '#EA6C0A',
          navy: '#0A0E1A',
          'navy-light': '#111827',
          card: '#0F172A',
        },
      },
      fontFamily: {
        arabic: ['var(--font-tajawal)', 'sans-serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config