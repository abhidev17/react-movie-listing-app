import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite configuration for CineVerse
// Configure base for GitHub Pages deployment (update if deploying to subpath)
export default defineConfig({
  plugins: [react()],
  base: '/', // Change to '/cineverse/' for GitHub Pages with repo name
})
