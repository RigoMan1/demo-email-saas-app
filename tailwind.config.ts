import type { Config } from 'tailwindcss'

export default {
  content: [],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        primary: {
          600: '#7F56D9',
          700: '#6941C6',
        },
        error: {
          100: '#FEE4E2',
          200: '#FECDCA',
          600: '#D92D20',
        },
      }
    },
  },
  plugins: [],
} satisfies Config