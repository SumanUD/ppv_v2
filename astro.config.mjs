import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://platformplayventure.com',
  compressHTML: true,
  // Legacy URL redirects (old /insights/ articles, /technology/, /services/, /product/)
  // live in the nginx server block so each one is a single real 301.
  build: {
    inlineStylesheets: 'auto'
  },
  vite: {
    build: {
      cssMinify: 'esbuild'
    }
  }
});
