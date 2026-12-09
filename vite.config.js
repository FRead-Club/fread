import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  // Set BASE_PATH=/repo-name/ when serving from a GitHub Pages project URL.
  base: process.env.BASE_PATH || '/',
  server: {
    host: true,
    port: 5173,
    allowedHosts: true,
  },
  preview: {
    host: true,
    port: 4173,
    allowedHosts: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        needham: resolve(import.meta.dirname, 'needham/index.html'),
        notFound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
});
