import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': `${import.meta.dirname}/src`,
      '@components': `${import.meta.dirname}/src/components`,
      '@pages': `${import.meta.dirname}/src/pages`,
      '@hooks': `${import.meta.dirname}/src/hooks`,
      '@context': `${import.meta.dirname}/src/context`,
      '@services': `${import.meta.dirname}/src/services`,
      '@types': `${import.meta.dirname}/src/types`,
      '@assets': `${import.meta.dirname}/src/assets`,
      '@sections': `${import.meta.dirname}/src/sections`,
      '@utils': `${import.meta.dirname}/src/utils`,
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 2000,
  },
})
