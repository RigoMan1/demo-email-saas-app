import type { Config } from 'tailwindcss';

export default {
  content: [],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          50: '#F9F5FF',
          100: '#E3D7FF',
          400: '#9A70F9',
          500: '#8A6BE0',
          600: '#7F56D9',
          700: '#6941C6',
          800: '#5E3AAE',
        },
        error: {
          100: '#FEE4E2',
          200: '#FECDCA',
          600: '#D92D20',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
