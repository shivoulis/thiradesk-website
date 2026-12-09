// thiradesk.com — static Astro site. Pages build to folders (/pricing/index.html), so every
// address ends in a slash and never in .html. xCloud builds it with `npm run build` and serves dist/.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://thiradesk.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // One stylesheet file, never inlined, so the strict Content-Security-Policy in .htaccess holds.
    inlineStylesheets: 'never',
  },
  integrations: [
    // English at /, Greek at /el/: each address lists its twin in the other language.
    sitemap({
      filter: (page) => !/\/(thanks|404)\/?$/.test(page),
      i18n: { defaultLocale: 'en', locales: { en: 'en', el: 'el' } },
    }),
  ],
});
