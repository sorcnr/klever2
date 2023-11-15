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
        brand: ["Big Shoulders Display"],
        std:["Oswald"]
      },
      colors: {
        web: {
          50: "#FFF2D8",
          100: "#EAD7BB",
          200: "#BCA37F",
          300: "#113946",
        },
      },
    },
  },
  plugins: [],
}
)

