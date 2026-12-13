import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'pages-route-entries',
      async closeBundle() {
        const root = resolve('dist');
        for (const route of ['courses', 'courses/guides', 'courses/patrick-tech', 'ticket', 'quay-thuong']) {
          const directory = resolve(root, route);
          await mkdir(directory, { recursive: true });
          await copyFile(resolve(root, 'index.html'), resolve(directory, 'index.html'));
        }
      },
    },
  ],
});
