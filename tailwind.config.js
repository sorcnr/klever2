/** @type {import('tailwindcss').Config} */
import withMT from '@material-tailwind/react/utils/withMT'

export default withMT({
  content: [

    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        klever: {
          void: "#111110",
          primary: "#1C1C1A",
          surface: "#2A2A26",
          elevated: "#3A3A34",
          cream: "#F5F2ED",
          "cream-deep": "#EDE9E2",
          product: "#D5CFC6",
          gold: {
            light: "#F0D898",
            primary: "#C4A96A",
            dark: "#8B7355",
            bronze: "#5C4A32",
          },
          text: {
            primary: "#F0EDE8",
            secondary: "#B8B4AE",
            muted: "#666660",
            disabled: "#3A3A34",
            dark: "#1C1C1A",
          },
          status: {
            success: "#1D9E75",
            error: "#E24B4A",
            warning: "#EF9F27",
            info: "#378ADD",
          }
        },
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '16': '64px',
        '20': '80px',
        '24': '96px',
        '32': '128px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '20px',
        'none': '0px',
      },
      letterSpacing: {
        'eyebrow': '0.16em',
        'button': '0.10em',
        'nav': '0.05em',
        'logo': '0.14em',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography')
  ],
}
)

