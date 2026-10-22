import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true, // Listen on all network interfaces
    port: 5173,
    allowedHosts: ['beta.kiot.ac.in', 'kiot.ac.in', '.kiot.ac.in', 'localhost', '127.0.0.1'],
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: ['beta.kiot.ac.in', 'kiot.ac.in', '.kiot.ac.in', 'localhost', '127.0.0.1'],
  },
  build: {
    chunkSizeWarningLimit: 3000,
  }
})
