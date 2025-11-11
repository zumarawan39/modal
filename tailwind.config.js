/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        secondary: '#161616',
        light: '#ffffff',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
        '3xl': '30px',
      },
      borderRadius: {
        full: '50%',
      },
      boxShadow: {
        modal: '0 10px 20px 0 rgba(0, 0, 0, 0.08)',
      },
      fontSize: {
        modal: '20px',
      },
      fontWeight: {
        modal: 600,
      },
    },
  },
  plugins: [],
}
