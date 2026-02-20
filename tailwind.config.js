/** @type {import('tailwindcss').Config} */
import withMT from '@material-tailwind/react/utils/withMT'

export default withMT({
  content: [

    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {

    extend: {
      backgroundImage: {
        'par1': 'url("src\\img\burcakyarin_a_lifestyle_shot_for_work_uniform_collection_e0334de1-43de-4444-9bbc-ec7306271b09.jpg")'
      },
      fontFamily:{
        menu: ["Oswald", "sans-serif"],
        brand: ["Poppins", "sans-serif"],
        body: ["Inter", "sans-serif"],
        std:["Oswald"]
      },
      letterSpacing: {
        wider: '0.075em', // Custom spacing
        widest: '0.3em',  // Even larger spacing
      },
      colors: {
        web: {
          50: "#f8f9fa",
          100: "#e5e7eb",
          200: "#0f766e",
          300: "#1f2937",
        },
      },
    },
  },
  plugins: [],
}
)

