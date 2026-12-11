import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// strictPort: without it Vite moves to the next free port, which is the dashboard's 5174.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
})
