import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path supports GitHub Pages project sites (e.g. /<repo-name>/) and custom domains (/).
// Set VITE_BASE_PATH in GitHub Actions to "/<repo-name>/" (defaults to "./" or "/" for local dev).
const base = process.env.VITE_BASE_PATH || '/';

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          charts: ['recharts'],
          math: ['katex'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
