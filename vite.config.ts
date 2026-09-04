import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Rutas relativas: permite desplegar el build en cualquier hosting,
  // incluida una subcarpeta, sin configuración adicional.
  base: './',
  plugins: [react(), tailwindcss()],
})
