import { defineConfig } from 'vite';
import { createReadStream, existsSync } from 'node:fs';
import { resolve } from 'node:path';

// The published game is the folder above this one. Models, textures and
// pictures live once, in ../assets; "npm run build" writes ../index.html and ../js.
const TYPES = { json: 'application/json', webp: 'image/webp', jpg: 'image/jpeg', glb: 'model/gltf-binary' };
const serveAssets = {
  name: 'serve-assets',
  apply: 'serve',
  configureServer(server) {
    const root = resolve(server.config.root, '../assets');
    server.middlewares.use('/assets', (req, res, next) => {
      const f = resolve(root, `.${decodeURIComponent(req.url.split('?')[0])}`);
      if (!f.startsWith(root) || !existsSync(f)) return next();
      res.setHeader('content-type', TYPES[f.split('.').pop()] || 'application/octet-stream');
      createReadStream(f).pipe(res);
    });
  },
};

export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [serveAssets],
  build: {
    target: 'es2022',
    outDir: '..',
    emptyOutDir: false,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        entryFileNames: 'js/game.js',
        chunkFileNames: 'js/[name].js',
        assetFileNames: 'js/[name][extname]',
        manualChunks(id) {
          if (id.includes('/node_modules/three/build/')) return 'three-core';
          if (id.includes('/node_modules/three/examples/')) return 'three-addons';
        },
      },
    },
  },
});
