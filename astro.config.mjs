import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://smith-and-sons.pages.dev',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
