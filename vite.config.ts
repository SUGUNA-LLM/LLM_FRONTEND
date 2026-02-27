import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// During development we proxy API calls to the FastAPI server to dodge CORS
// entirely.  The backend must still be configured with proper CORS headers
// for production, but the dev server proxy makes local iteration painless.
const apiUrl = process.env.VITE_API_BASE_URL || 'http://127.0.0.1:8001'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  server: {
    proxy: {
      // route any /api/* request to the backend
      '/api': {
        target: apiUrl,
        changeOrigin: true,
        secure: false,
      },
      // the simplified chat endpoint lives at /chat on the FastAPI app
      '/chat': {
        target: apiUrl,
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
