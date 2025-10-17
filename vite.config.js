import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    //aquí configuro la ruta de los test para que reconozca la @ como src
    alias: {
      '@': '/src'
    }
  },
  plugins: [vue()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: []
  }
})
