import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' lets the build work both on a custom domain and at username.github.io/aditi/
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
