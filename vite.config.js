import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: process.env.BASE_PATH || '/tmh-school-website-url/',
  plugins: [react(), tailwindcss()],
})
