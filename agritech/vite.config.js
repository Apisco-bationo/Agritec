import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'url'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: [
      { find: '@/components/ui', replacement: fileURLToPath(new URL('./src/composants/UI', import.meta.url)) },
      { find: '@/components', replacement: fileURLToPath(new URL('./src/composants', import.meta.url)) },
      { find: '@/lib', replacement: fileURLToPath(new URL('./src/Lib', import.meta.url)) },
      { find: '@/hooks', replacement: fileURLToPath(new URL('./src/crochets', import.meta.url)) },
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
    ],
  },
  plugins: [react()],
})
