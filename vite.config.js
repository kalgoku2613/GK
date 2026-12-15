import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function copyStaticMediaPlugin() {
  const staticTargets = [
    'makeup',
    'blouse',
    'saree draping',
    'videos',
    'kalpana-logo.jpg'
  ];

  return {
    name: 'copy-static-media',
    closeBundle() {
      const rootDir = process.cwd();
      const distDir = path.resolve(rootDir, 'dist');
      for (const item of staticTargets) {
        const src = path.resolve(rootDir, item);
        const dest = path.resolve(distDir, item);
        if (fs.existsSync(src)) {
          fs.cpSync(src, dest, { recursive: true, force: true });
        }
      }
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [copyStaticMediaPlugin()],
  server: {
    port: 3000,
    host: true,
    allowedHosts: true
  }
});
