/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        alabaster: '#FAF9F6',
        linen: '#EDE8DF',
        sage: '#87988A',
        forest: '#263D35',
        anthracite: '#252725',
        olive: '#4A524D',
        crimson: '#B42318',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'editorial': '0 14px 34px -12px rgba(38, 61, 53, 0.08)',
        'editorial-hover': '0 22px 48px -12px rgba(38, 61, 53, 0.15)',
      },
    },
  },
  plugins: [],
}

