import { defineConfig } from 'vite';

export default defineConfig({
  base: '/pavlov-2/',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },

  server: {
    port: 3000,
    open: true,
  },
});