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
        menu: ["Caveat"],
        brand: ["Poppins"],
        std:["Oswald"]
      },
      letterSpacing: {
        wider: '0.075em', // Custom spacing
        widest: '0.3em',  // Even larger spacing
      },
      colors: {
        web: {
          50: "#FAF7F0",
          100: "#D8D2C2",
          200: "#B17457",
          300: "#4A4947",
        },
      },
    },
  },
  plugins: [],
}
)

