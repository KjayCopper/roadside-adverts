import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// Roadside Adverts - customer side of Roadside Radio advertising.
// The account API lives in the BOP container. In production nginx proxies
// /bop/* to the BOP same-origin; these dev/preview proxies mirror that.
const proxy = {
  '/bop': {
    target: process.env.VITE_BOP_PROXY_TARGET || 'http://localhost:3001',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/bop/, ''),
  },
}

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    target: 'es2020',
    cssCodeSplit: true,
  },
  server: {
    port: 5174,
    host: true,
    proxy,
  },
  preview: {
    port: 4174,
    host: true,
    proxy,
  },
})
