import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // Served from a sub-path when PLAYGROUND_BASE is set, e.g. "/tiwind-pixel/".
  base: process.env.PLAYGROUND_BASE ?? '/',
  plugins: [react()],
  resolve: {
    // Use @tiwind/pixel's sources (its "source" export condition): edits show up with HMR,
    // without rebuilding the package.
    conditions: ['source'],
  },
  build: {
    target: 'es2023',
    sourcemap: true,
  },
});
