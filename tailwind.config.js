/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'utkarsh': '#ca8a04', // Example
        'adarsh': '#FF9F1C', // Another example
        'text-backgroundColor':'rgb(20, 184, 166)',
      }
    },
  },
  plugins: [],
}