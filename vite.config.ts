import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(({ mode }) => {
  const { VITE_API_BASE_URL } = loadEnv(mode, process.cwd(), 'VITE_')
  const api = new URL(VITE_API_BASE_URL || 'http://localhost:8000/api/v1')
  if (!['https:', 'http:'].includes(api.protocol) ||
      (api.protocol === 'http:' && !['localhost', '127.0.0.1', '[::1]'].includes(api.hostname)) ||
      api.username || api.password || api.search || api.hash ||
      api.pathname.replace(/\/$/, '') !== '/api/v1') {
    throw new Error('Use an HTTPS FastAPI URL ending in /api/v1. HTTP is allowed only on localhost.')
  }

  return {
    plugins: [react(), tailwindcss()],
    build: {
      rolldownOptions: {
        input: { portal: 'index.html', widget: 'widget.html' },
      },
    },
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
      proxy: {
        '^/api/v1/auth/(register|login|me|logout)$': {
          target: api.origin,
          changeOrigin: true,
        },
      },
    },
  }
})
