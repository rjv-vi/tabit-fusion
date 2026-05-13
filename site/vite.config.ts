import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Имя репо GitHub Pages. Пуш будет в username.github.io/<repo>/.
// Можно перепределить через VITE_BASE при билде.
const repoName = 'tabit-fusion'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? `/${repoName}/` : '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1100,
  },
  server: {
    host: true,
    port: 5173,
  },
}))
