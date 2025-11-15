/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Color palette inspired by the design images
        'sage': '#c1c1a4',
        'hookers-green': '#416b5d',
        'dark-green': '#051c15',
        'beige': '#c1c1a4',
      },
    },
  },
  plugins: [],
}

