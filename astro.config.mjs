// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://veyosmartsolutions.com',

  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname.replace(/\/+$/, '');
        return !['/bedankt', '/404', '/404.html'].includes(path);
      }
    })
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});