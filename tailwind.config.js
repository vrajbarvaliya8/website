/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08090B',
        coal: '#111216',
        card: '#17191E',
        bone: '#F5F5F3',
        muted: '#92949A',
        gold: '#C7A46A',
        golddark: '#A9884F',
        silver: '#C8CDD5',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
