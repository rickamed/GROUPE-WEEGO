/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        weego: {
          deep:    '#0D3320',
          mid:     '#1A4731',
          accent:  '#3A7A4A',
          light:   '#5FAF72',
          pale:    '#EAF4ED',
          border:  '#C8DDD0',
          surface: '#F5F9F6',
        },
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
