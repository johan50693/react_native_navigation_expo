/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./presentation/**/*.{js,jsx,ts,tsx}"
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {

      colors: {
        primary: '#49129c',
        secondary: {
          DEFAULT: '#B40056',
          100: '#C51297',
          200: '#831266',
        },
        tertiary: '#EF2967'

      },

      fontFamily:{
        'dancing-bold': ['DancingScriptBold', 'sans-serif'],
        'dancing-medium': ['DancingScriptMedium', 'sans-serif'],
        'dancing-regular': ['DancingScriptRegular', 'sans-serif'],
      }
    },
  },
  plugins: [],
}