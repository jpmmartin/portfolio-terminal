import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { prerender } from './build/prerender.ts';

const page = (path: string) => resolve(import.meta.dirname, path);

export default defineConfig({
  // Relative, so the same build works under github.io/portfolio-terminal/, on a
  // custom domain or in any folder.
  base: './',
  appType: 'mpa',
  plugins: [react(), prerender()],
  build: {
    // React asks for its notice to go with its code.
    license: { fileName: 'licenses.md' },
    rolldownOptions: {
      input: [page('index.html'), page('en/index.html'), page('es/index.html')],
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
    // The longest ones take more than the usual 5 seconds on a busy machine.
    testTimeout: 15_000,
  },
});
