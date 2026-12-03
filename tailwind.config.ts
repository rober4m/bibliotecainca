import type { Config } from 'tailwindcss';

// Hex values live only in this file. Components use the token names.
export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './content/**/*.ts'],
  theme: {
    extend: {
      colors: {
        ochre: {
          50: '#FAF5EC',
          100: '#F1E5CF',
          300: '#C9A46A',
          500: '#A57A3A', // logo (TODO: sample exact value with an eyedropper)
          600: '#8A6430',
          700: '#7A5828',
          DEFAULT: '#A57A3A',
        },
        ink: { DEFAULT: '#111111', 700: '#3A3A3A' },
        paper: { DEFAULT: '#FFFFFF', 50: '#FAF8F4' },
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
