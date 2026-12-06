import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.VERCEL
  ? '/'
  : '/AGRI-VERSE-landing-page/',
  plugins: [react()],
})
