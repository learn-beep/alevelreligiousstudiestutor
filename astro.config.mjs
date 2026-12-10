import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.alevelreligiousstudiestutor.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/print/') && !page.includes('/data/') && !page.includes('/thank-you/') })],
});
