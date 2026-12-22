import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configurado con base: './' para despliegue directo en GitHub Pages
export default defineConfig({
  base: './',
  plugins: [react()],
});
