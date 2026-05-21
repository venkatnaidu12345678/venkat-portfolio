/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3d8b8f',
          dark: '#1e4d52',
          light: '#c5e8e8',
          muted: '#7eb8bc',
        },
        background: '#ffffff',
        surface: '#f5fafa',
        card: '#ffffff',
        'card-mint': '#e8f6f6',
        dark: '#15202b',
        body: '#475569',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(180deg, #b8dede 0%, #d8ecec 45%, #eef7f7 100%)',
        'primary-gradient': 'linear-gradient(135deg, #3d8b8f 0%, #2d7377 100%)',
      },
      boxShadow: {
        soft: '0 10px 40px rgba(61, 139, 143, 0.12)',
        card: '0 8px 30px rgba(30, 77, 82, 0.08)',
        float: '0 20px 50px rgba(61, 139, 143, 0.15)',
      },
    },
  },
  plugins: [],
}
