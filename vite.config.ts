import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// GitHub Pages serves the site from /tooljet-feature/, so production builds use that base.
// The dev server keeps "/" so http://localhost:5173 still works.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/tooljet-feature/' : '/',
  plugins: [react(), tailwindcss()],
}))
