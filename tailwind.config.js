/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-gray': '#3D3D3D', // Ajoute la couleur ici
        'custom-orange': '#FF4500', // Ajoute la couleur ici
      },

      fontFamily: {
        smooch: ['Smooch Sans', 'sans-serif'], 
      },
    },
  },
  plugins: [],
}
