import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Situs user/org GitHub Pages (<user>.github.io) dilayani dari root, jadi base '/'
export default defineConfig({
  base: '/',
  plugins: [react()],
})
