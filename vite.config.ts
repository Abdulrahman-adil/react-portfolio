import path from 'path';
import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Local dev-only mock for /api/stats.php so Vite dev server can test the
 * visitor counter and heart button identically to Hostinger's PHP 8.2 backend.
 */
function localStatsApiPlugin(): Plugin {
  const store = { visits: 205, likes: 0 };

  return {
    name: 'local-stats-api',
    configureServer(server) {
      server.middlewares.use('/api/stats.php', (req, res) => {
        const url = new URL(req.url || '/', 'http://localhost');
        const action = url.searchParams.get('action') || '';

        if (req.method === 'POST') {
          if (action === 'visit') store.visits += 1;
          else if (action === 'like') store.likes += 1;
          else if (action === 'unlike') store.likes = Math.max(0, store.likes - 1);
        }

        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store');
        res.end(JSON.stringify(store));
      });
    },
  };
}

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react(), localStatsApiPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
