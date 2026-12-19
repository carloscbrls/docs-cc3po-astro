// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://docs.cc3po.com',
  integrations: [
    sitemap({
      // Internal guides (e.g. the Sales Guide) carry noindex frontmatter but the
      // sitemap integration would otherwise still list them — keep them out.
      filter: (page) => !page.includes('/guides/sales-guide'),
    }),
  ],
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
