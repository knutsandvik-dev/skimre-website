import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('news', ({ data }) => !data.draft && data.lang === 'se'))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: 'SKIMRE Ođđasat',
    description: 'Almmuhusat, veršuvdnaođasmahttimat ja čilgehusat SKIMRE:s.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `${base}/se/news/${post.slug.replace(/^se\//, '')}/`,
    })),
  });
}
