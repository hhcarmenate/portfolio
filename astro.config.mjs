import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Override with PUBLIC_SITE_URL in .env or the hosting dashboard (e.g. preview URLs) — HTTPS, no trailing slash.
const site = (process.env.PUBLIC_SITE_URL ?? 'https://henrycarmenate.com').replace(/\/$/, '');

export default defineConfig({
  site,
  integrations: [sitemap()],
  output: 'static',
  // Astro 7 defaults to 'jsx', which drops the line-break spaces between inline elements (e.g. hero headline, footer credit).
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
  },
});
