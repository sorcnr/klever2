/** @type {import('tailwindcss').Config} */
import withMT from '@material-tailwind/react/utils/withMT'

function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${variableName}), ${opacityValue})`;
    }
    return `rgb(var(${variableName}))`;
  };
}

export default withMT({
  darkMode: 'class',
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        klever: {
          void: withOpacity('--klever-void'),
          primary: withOpacity('--klever-primary'),
          surface: withOpacity('--klever-surface'),
          elevated: withOpacity('--klever-elevated'),
          cream: withOpacity('--klever-cream'),
          "cream-deep": withOpacity('--klever-cream-deep'),
          product: withOpacity('--klever-product'),
          border: withOpacity('--klever-border'),
          gold: {
            light: withOpacity('--klever-gold-light'),
            primary: withOpacity('--klever-gold-primary'),
            dark: withOpacity('--klever-gold-dark'),
            bronze: withOpacity('--klever-gold-bronze'),
          },
          text: {
            primary: withOpacity('--klever-text-primary'),
            secondary: withOpacity('--klever-text-secondary'),
            muted: withOpacity('--klever-text-muted'),
            disabled: withOpacity('--klever-text-disabled'),
            dark: withOpacity('--klever-text-dark'),
          },
          status: {
            success: withOpacity('--klever-status-success'),
            error: withOpacity('--klever-status-error'),
            warning: withOpacity('--klever-status-warning'),
            info: withOpacity('--klever-status-info'),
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

