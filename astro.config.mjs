import { defineConfig } from 'astro/config';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: 'https://smith-and-sons.pages.dev',
  output: 'static',
  trailingSlash: 'ignore',

  build: {
    format: 'directory',
  },

  adapter: cloudflare()
});