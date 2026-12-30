import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { writeStoreSeo } from './scripts/build-seo.mjs';

export default defineConfig(({ mode }) => ({
  build: {
    rollupOptions: {
      input: {
        store: resolve('index.html'),
        admin: resolve('quanly/index.html'),
        preorder: resolve('dattruoc/index.html'),
      },
    },
  },
  plugins: [
    react(),
    {
      name: 'pages-route-entries',
      apply: 'build',
      async closeBundle() {
        const root = resolve('dist');
        await writeStoreSeo(root, await readFile(resolve(root, 'index.html'), 'utf8'), loadEnv(mode, process.cwd(), 'VITE_'));

      },
    },
  ],
}));
