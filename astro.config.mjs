// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://risemeedu.com',
  adapter: node({ mode: 'standalone' }),
  // İlk sürüm yalnızca Türkçe; Almanca sayfalar ileride /de/ altına eklenecek (05.10 · K03)
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'de'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
