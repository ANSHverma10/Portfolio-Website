/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        "custom-sm": "500px",
        "custom-lg": "1350px",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        spacegrotesk: ['Space Grotesk', 'sans-serif'],
        sniglet: ['"Sniglet"', "cursive"],
        bangers: ['"Bangers"', "cursive"],
        caveat: ['"Caveat"', "cursive"],
        creepster: ['"Creepster"', "cursive"],
        glitch: ['"Rubik Glitch"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
