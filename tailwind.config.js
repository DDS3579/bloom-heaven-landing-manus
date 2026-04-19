module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './scenes/**/*.{js,jsx}',
    './animations/**/*.{js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        bloom: {
          blush: '#f7d9e3',
          rose: '#f35b8c',
          plum: '#2c1025',
          gold: '#e8c07d',
          ink: '#09030a',
          mist: '#fdf7fb'
        }
      },
      boxShadow: {
        bloom: '0 30px 80px rgba(243, 91, 140, 0.16)'
      },
      backgroundImage: {
        'luxury-radial': 'radial-gradient(circle at top, rgba(243,91,140,0.15), transparent 35%), radial-gradient(circle at 20% 20%, rgba(232,192,125,0.14), transparent 25%), linear-gradient(180deg, #09030a 0%, #140716 45%, #09030a 100%)'
      },
      letterSpacing: {
        luxe: '0.24em'
      }
    }
  },
  plugins: []
};
