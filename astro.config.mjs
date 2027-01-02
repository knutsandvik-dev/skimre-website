import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';

const siteUrl = process.env.SITE_URL || 'https://skimre.photo';
const basePath = process.env.BASE_PATH || '/';

export default defineConfig({
  site: siteUrl,
  base: basePath,
  trailingSlash: 'ignore',
  integrations: [
    starlight({
      title: {
        en: 'SKIMRE Docs',
        no: 'SKIMRE Dokumentasjon',
        se: 'SKIMRE Veahkki',
      },
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        no: { label: 'Norsk bokmål', lang: 'nb-NO' },
        se: { label: 'Davvisámegiella', lang: 'se' },
      },
      logo: {
        src: './public/brand/skimre-icon-sm.png',
        alt: 'SKIMRE',
      },
      favicon: '/brand/skimre-icon-sm.png',
      head: [
        {
          tag: 'script',
          attrs: {
            defer: true,
            src: 'https://cloud.umami.is/script.js',
            'data-website-id': '249b084c-2c69-4e8e-aaa9-19e8d2f13108',
          },
        },
      ],
      customCss: ['./src/styles/starlight.css'],
      social: {
        github: 'https://github.com/knutsandvik-dev/kornrom',
      },
      sidebar: [
        {
          label: 'Getting Started',
          translations: { 'nb-NO': 'Kom i gang', se: 'Álgit' },
          items: [
            { slug: 'docs/getting-started' },
            { slug: 'docs/installation' },
            { slug: 'docs/system-requirements' },
          ],
        },
        {
          label: 'Workflows',
          translations: { 'nb-NO': 'Arbeidsflyt', se: 'Bargojohtu' },
          items: [
            { slug: 'docs/photo-library' },
            { slug: 'docs/raw-editing' },
            { slug: 'docs/export' },
            { slug: 'docs/print-layout' },
            { slug: 'docs/lightroom' },
          ],
        },
        {
          label: 'Analog Photography',
          translations: { 'nb-NO': 'Analogt fotografi', se: 'Analoga govven' },
          items: [
            { slug: 'docs/analog-photography' },
            { slug: 'docs/negative-conversion' },
            { slug: 'docs/film-scanning' },
          ],
        },
        {
          label: 'Help',
          translations: { 'nb-NO': 'Hjelp', se: 'Veahkki' },
          items: [
            { slug: 'docs/troubleshooting' },
            { slug: 'docs/faq' },
          ],
        },
      ],
      disable404Route: true,
    }),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) => !page.includes('/404'),
    }),
  ],
  image: {
    service: { entrypoint: 'astro/assets/services/noop' },
  },
});
