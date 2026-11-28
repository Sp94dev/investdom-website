// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import partytown from '@astrojs/partytown';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.investdom.com.pl',
  trailingSlash: 'never',
  output: 'server',
  adapter: vercel(),
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    sitemap(),
    partytown({
      config: {
        forward: ['dataLayer.push'],
      },
    }),
  ]
});
