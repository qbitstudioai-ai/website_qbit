import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    /** Явный IPv4 — иногда `localhost` в браузере не попадает на слушающий процесс */
    host: '127.0.0.1',
    port: 5173,
    strictPort: false,
    open: true,
  },
})
