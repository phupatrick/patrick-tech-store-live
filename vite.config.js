import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'pages-route-entries',
      apply: 'build',
      async closeBundle() {
        const root = resolve('dist');
        for (const route of ['courses', 'courses/guides', 'courses/patrick-tech', 'ticket', 'ticket/tinh-tien-hoan', 'quay-thuong']) {
          const directory = resolve(root, route);
          await mkdir(directory, { recursive: true });
          await copyFile(resolve(root, 'index.html'), resolve(directory, 'index.html'));
        }

        const mailDomainDirectory = resolve(root, 'mail-domain');
        const storeHtml = await readFile(resolve(root, 'index.html'), 'utf8');
        const mailDomainHtml = storeHtml.replace(
          '<title>Patrick Tech Store</title>',
          [
            '<title>Mail Domain | Patrick Tech Store</title>',
            '<meta name="description" content="Dịch vụ email theo tên miền riêng. Hỏi giá tại Patrick Tech Store qua Zalo hoặc Telegram." />',
            '<link rel="canonical" href="https://patricktechmedia.store/mail-domain/" />',
          ].join('\n    ')
        );
        await mkdir(mailDomainDirectory, { recursive: true });
        await writeFile(resolve(mailDomainDirectory, 'index.html'), mailDomainHtml);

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
});
