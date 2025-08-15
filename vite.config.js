import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const isDev = process.env.NODE_ENV === 'development';

export default defineConfig({
  plugins: [react()],
  base: isDev ? '/' : '/Tiendacomponentes.ui/',
  server: {
    port: 5173,
    strictPort: true,
    cors: true,
    proxy: {
      // Proxy para componentes
      '/components': {
        target: 'https://tiendadecomponentes-api-production.up.railway.app',
        changeOrigin: true,
        secure: true,
      },
      // Proxy para inventario si quieres
      '/inventory': {
        target: 'https://tiendadecomponentes-api-production.up.railway.app',
        changeOrigin: true,
        secure: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});

