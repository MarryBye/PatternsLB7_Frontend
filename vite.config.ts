import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  plugins: [],
  server: {
    port: 3000,       
    open: true,       
  },
  build: {
    outDir: 'dist',   
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src')
    }
  }
})