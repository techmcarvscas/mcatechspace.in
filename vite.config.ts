import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function githubPagesAppRoutesPlugin(): Plugin {
  return {
    name: 'github-pages-app-routes',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtml = path.join(distDir, 'index.html');
      const appsJsonPath = path.resolve(__dirname, 'public/data/apps.json');

      if (!fs.existsSync(indexHtml)) return;

      // SPA fallback on GitHub Pages
      fs.copyFileSync(indexHtml, path.join(distDir, '404.html'));

      // Pre-create direct static directory for /faculty route
      const facultyRouteDir = path.join(distDir, 'faculty');
      fs.mkdirSync(facultyRouteDir, { recursive: true });
      fs.copyFileSync(indexHtml, path.join(facultyRouteDir, 'index.html'));

      // Pre-create direct static directories for each published app route (e.g. /habitflow -> dist/habitflow/index.html)
      if (fs.existsSync(appsJsonPath)) {
        const raw = JSON.parse(fs.readFileSync(appsJsonPath, 'utf-8')) as {
          apps?: Array<{ id?: string; name?: string; status?: string }>;
        };
        for (const app of raw.apps ?? []) {
          if (app.status !== 'published' || !app.name) continue;
          const cleanName = app.name.toLowerCase().replace(/[^a-z0-9]/g, '');
          const slug =
            app.id === 'com-eventapp-gatherly' || cleanName === 'eventmanagement'
              ? 'event-management'
              : cleanName;
          if (!slug) continue;
          const routeDir = path.join(distDir, slug);
          fs.mkdirSync(routeDir, { recursive: true });
          fs.copyFileSync(indexHtml, path.join(routeDir, 'index.html'));
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), githubPagesAppRoutesPlugin()],
});
