import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = (await getCollection('news', ({ data }) => !data.draft && data.lang === 'no'))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: 'SKIMRE Nyheter',
    description: 'Kunngjøringer, utgivelsesoppdateringer og notater fra SKIMRE.',
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `${base}/no/news/${post.slug.replace(/^no\//, '')}/`,
    })),
  });
}
