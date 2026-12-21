import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { writeStoreSeo } from './scripts/build-seo.mjs';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: 'pages-route-entries',
      apply: 'build',
      async closeBundle() {
        const root = resolve('dist');
        await writeStoreSeo(root, await readFile(resolve(root, 'index.html'), 'utf8'), loadEnv(mode, process.cwd(), 'VITE_'));

        const adminDirectory = resolve(root, 'quanly');
        const adminIndex = resolve(adminDirectory, 'index.html');
        let adminHtml = await readFile(adminIndex, 'utf8');
        for (const extension of ['css', 'js']) {
          const filename = `admin.${extension}`;
          const content = await readFile(resolve(adminDirectory, filename));
          const hash = createHash('sha256').update(content).digest('hex').slice(0, 12);
          const versionedFilename = `admin.${hash}.${extension}`;
          await writeFile(resolve(adminDirectory, versionedFilename), content);
          adminHtml = adminHtml.replace(`"./${filename}"`, `"./${versionedFilename}"`);
        }
        await writeFile(adminIndex, adminHtml);
      },
    },
  ],
}));
