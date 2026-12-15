import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://kenlin3002-source.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
});
