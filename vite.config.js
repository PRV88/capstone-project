import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        // Carbon's SCSS uses modern @use/@forward — silence legacy warnings
        silenceDeprecations: ['legacy-js-api'],
      },
    },
  },
})
