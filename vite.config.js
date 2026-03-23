import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: '/news/dashboard/',
  plugins: [vue()],
  server: {
    host: '127.0.0.1',
    port: 4175
  },
  preview: {
    host: '127.0.0.1',
    port: 4175
  }
})
