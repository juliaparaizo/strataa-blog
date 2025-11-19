import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'strata': {
          red: '#D0182A',
          'off-white': '#F8F5F2',
        },
      },
      fontFamily: {
        'playfair': ['var(--font-playfair)', 'serif'],
        'inter': ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        'futura': ['futura-100', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      maxWidth: {
        '4xl': '960px',
      }
    },
  },
  plugins: [],
}
export default config
