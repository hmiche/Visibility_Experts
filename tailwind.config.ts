import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A0A0A',
        accent: { DEFAULT: '#2B4BFF', soft: '#E8EDFF' },
        cream: '#F6F4EE',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      maxWidth: { container: '1200px' },
    },
  },
  plugins: [],
};
export default config;
