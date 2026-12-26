/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tema claro neutro; o cobalto aparece só em botões, links e seleção.
        background: '#FFFFFF',
        surface: '#F5F5F7', // Seções alternadas e caixas
        fill: '#E8E8ED', // Trilhos e botões secundários
        line: '#D2D2D7', // Divisores
        text: '#1D1D1F',
        muted: '#5F5F64', // Texto secundário (5:1 ou mais sobre fill)
        accent: '#2B48C9',
        'accent-hover': '#1E37A6',
        device: '#1D1D1F', // Moldura do tablet
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        mono: ['ui-monospace', '"SF Mono"', 'Menlo', 'monospace'],
      },
      maxWidth: {
        page: '1120px',
      },
      transitionTimingFunction: {
        apple: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
    },
  },
  plugins: [],
}
