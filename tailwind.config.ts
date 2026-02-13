import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Outfit', 'sans-serif'],
        sans: ['Source Sans 3', 'sans-serif'],
      },
      colors: {
        accent: {
          green: '#5d7a6a',
          warm: '#8b7355',
        },
      },
      backdropBlur: {
        '25': '25px',
      },
    },
  },
  plugins: [],
}
export default config
