/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.js',
  ],
  theme: {
    extend: {
      spacing: {
        '4.5': '1.125rem',
      },
      colors: {
        // Palette 1: https://colorhunt.co/palette/2e073f7a1cacad49e1ebd3f8
        p1: {
          deep: '#2E073F',
          purple: '#7A1CAC',
          bright: '#AD49E1',
          lavender: '#EBD3F8',
        },
        // Palette 2: https://colorhunt.co/palette/0000003e065f700b978e05c2
        p2: {
          black: '#000000',
          midnight: '#3E065F',
          rich: '#700B97',
          electric: '#8E05C2',
        },
        // Combined semantic theme tokens
        brand: {
          black: '#000000',
          deep: '#2E073F',
          midnight: '#3E065F',
          purple: '#7A1CAC',
          rich: '#700B97',
          electric: '#8E05C2',
          bright: '#AD49E1',
          lavender: '#EBD3F8',
        },
      },
      fontFamily: {
        sans: ['"Manrope"', '"Space Grotesk"', 'Outfit', 'system-ui', 'sans-serif'],
        inter: ['"Inter"', '"Outfit"', 'sans-serif'],
        outfit: ['"Outfit"', 'sans-serif'],
        manrope: ['"Manrope"', 'sans-serif'],
        display: ['"Manrope"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        grotesk: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        spaceMono: ['"Space Mono"', 'monospace'],
        fraunces: ['"Fraunces"', 'serif'],
      },
      backgroundImage: {
        'brand-radial': 'radial-gradient(circle at 50% 50%, #2E073F 0%, #3E065F 45%, #000000 100%)',
        'purple-gradient': 'linear-gradient(135deg, #7A1CAC, #AD49E1, #EBD3F8)',
        'electric-gradient': 'linear-gradient(135deg, #3E065F, #700B97, #8E05C2, #AD49E1)',
      },
      boxShadow: {
        'glow-electric': '0 0 35px -5px rgba(142, 5, 194, 0.65)',
        'glow-bright': '0 0 35px -5px rgba(173, 73, 225, 0.65)',
        'glow-lavender': '0 0 30px -5px rgba(235, 211, 248, 0.5)',
      },
    },
  },
  plugins: [],
};
