/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#08080C',
        charcoal: '#12121B',
        surface: '#161622',
        violet: {
          electric: '#8B5CF6',
          neon: '#B58AFF',
          deep: '#5B21B6',
        },
        mist: '#A1A1B5',
        dim: '#6B6B80',
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Sora"', 'sans-serif'],
        heading: ['"Sora"', '"Space Grotesk"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'radial-violet': 'radial-gradient(circle at center, rgba(139, 92, 246, 0.22) 0%, rgba(139, 92, 246, 0.04) 45%, transparent 72%)',
        'gradient-brand': 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 50%, #EC4899 100%)',
        'gradient-text': 'linear-gradient(120deg, #FFFFFF 15%, #B58AFF 55%, #60A5FA 85%, #F472B6 100%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(139, 92, 246, 0.28)',
        'glow-lg': '0 0 80px rgba(139, 92, 246, 0.35)',
        'card-border': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
      },
      animation: {
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'float-delayed': 'floatSlow 8.5s ease-in-out 1.8s infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'marquee': 'marquee 32s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.65', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.06)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
