import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    category: z.enum(['Essay', 'Book Review', 'Poetry', 'Translation', 'Editorial']),
    date: z.string(),
    publication: z.string().optional(),
    excerpt: z.string(),
    coverImage: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(10),
  }),
});

export const collections = { works };
