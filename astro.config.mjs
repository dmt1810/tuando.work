import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';
export default defineConfig({
  site: 'https://tuando.work',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'vi'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    mdx(),
    sitemap({
      // The /work/ project aliases are canonicalized to /projects/.
      filter: (page) =>
        !page.includes('/404') &&
        !/\/work\/(catsa|cenhomes|dichung|hncc)\/$/.test(page),
      i18n: { defaultLocale: 'en', locales: { en: 'en', vi: 'vi' } },
    }),
  ],
  build: { inlineStylesheets: 'never' },
  vite: { plugins: [tailwind()], build: { assetsInlineLimit: 0 } },
});
