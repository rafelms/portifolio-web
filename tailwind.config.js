/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Tema claro "papel e tinta" com acento cobalto.
        // Contrastes (sobre background): text 15.6:1 · muted 5.6:1 · accent 7.1:1
        background: '#F6F5F1', // Papel quente
        surface: '#FFFFFF', // Cartões e superfícies elevadas
        subtle: '#EEECE6', // Faixas e seções alternadas
        line: '#E2DFD6', // Bordas e divisores
        primary: '#17202B', // Tinta — fundos de botões/badges (texto branco: 16.6:1)
        'primary-hover': '#2B48C9', // Cobalto — hover de fundos
        'primary-light': '#2B48C9', // Destaque em texto/ícones
        'on-primary': '#FFFFFF',
        accent: '#2B48C9',
        'accent-soft': '#E7EBFB',
        highlight: '#F2A65A', // Âmbar — apenas decorativo (pontos da linha do tempo)
        text: '#17202B',
        muted: '#5A6372', // Texto secundário
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(23,32,43,0.04), 0 8px 24px -12px rgba(23,32,43,0.12)',
        lift: '0 2px 4px rgba(23,32,43,0.04), 0 24px 48px -24px rgba(23,32,43,0.28)',
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'caret': 'caret 1.1s step-start infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
        caret: {
          '50%': { opacity: '0' },
        },
      }
    },
  },
  plugins: [],
}
