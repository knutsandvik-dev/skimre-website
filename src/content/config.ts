import { defineCollection, z } from 'astro:content';
import { docsSchema } from '@astrojs/starlight/schema';

const docs = defineCollection({
  schema: docsSchema(),
});

const news = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string().default('Knut Sandvik'),
    pubDate: z.coerce.date(),
    category: z.enum(['release', 'development', 'analog', 'tutorial', 'announcement']),
    lang: z.enum(['en', 'no', 'se']),
    coverImage: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { docs, news };
