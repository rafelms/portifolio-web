// Cores definidas em src/index.css, uma versão por tema
const color = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: color('background'),
        surface: color('surface'), // Seções alternadas e caixas
        card: color('card'), // Cartões sobre surface e placas do objeto 3D
        fill: color('fill'), // Trilhos e botões secundários
        tile: color('tile'), // Ícones da dock
        line: color('line'), // Divisores
        device: color('device'), // Moldura do tablet
        text: color('text'),
        muted: color('muted'), // Texto secundário
        accent: color('accent'), // Links e ícones
        'accent-hover': color('accent-hover'),
        button: color('button'),
        'button-hover': color('button-hover'),
        selected: color('selected'), // Opção ativa dos controles segmentados
        'on-selected': color('on-selected'),
        success: color('success'),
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
