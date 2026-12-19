import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts'],
  format: 'esm',
  platform: 'browser',
  target: 'es2023',
  dts: true,
  sourcemap: true,
  clean: true,
  // The stylesheet ships as plain CSS: consumers import '@tiwind/pixel/styles.css' once.
  copy: [
    { from: 'src/styles', to: 'dist' },
    { from: 'src/tokens.json', to: 'dist' },
  ],
  publint: true,
});
