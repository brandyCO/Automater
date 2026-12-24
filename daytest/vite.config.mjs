// Builds the app's bench/daytest.ts (the everyday stills' route + its sliced fallback) as one script that can be put into
// any page, the app's own WebView included, over DevTools: it defines window.__dayTest. APP = the app's checkout.
import { defineConfig } from 'vite';
import path from 'node:path';
const APP = path.resolve(process.env.APP || 'app');
export default defineConfig({
  root: APP,
  logLevel: 'warn',
  publicDir: false,
  build: {
    outDir: path.resolve(process.env.OUT || 'daytest-dist'), emptyOutDir: true, minify: false,
    lib: { entry: path.join(APP, 'bench/daytest.ts'), name: 'dayTestLib', formats: ['iife'], fileName: () => 'daytest.js' },
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  worker: { format: 'iife' },
});
