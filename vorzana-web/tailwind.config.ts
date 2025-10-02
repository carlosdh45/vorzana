import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
    './plugins/**/*.{js,ts}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#eef7ff',
          100: '#d8ecff',
          200: '#b6ddff',
          300: '#84c6ff',
          400: '#4da8ff',
          500: '#1f85ff',   // primario
          600: '#1869db',
          700: '#144fb0',
          800: '#123f8c',
          900: '#112f69',
        }
      }
    }
  }
}
