/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: '1.25rem',
        sm: '2rem',
        lg: '3rem',
        '2xl': '4rem',
        '3xl': '5rem',
        '4xl': '6rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
        '4xl': '2560px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        inter: ['"Plus Jakarta Sans"', 'sans-serif'],
        clash: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        paper: '#FFFFFF',
        petrol: {
          base: '#0A0A0A',
          mid: '#1A1A1A',
          ink: '#333333',
          accent: '#EBEBEB',
          electric: '#8C8C8C',
        },
      },
      screens: {
        xs: '375px',
        '2xl': '1536px',
        '3xl': '1920px',
        '4xl': '2560px',
      },
    },
  },
  plugins: [],
};
