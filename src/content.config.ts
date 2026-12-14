import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const isoDateField = z
  .union([z.string(), z.date()])
  .transform((val) => (val instanceof Date ? val.toISOString().slice(0, 10) : val));

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    plugin: z.string().default('feedback-system'),
    section: z.string(),
    order: z.number(),
    updated: isoDateField.optional()
  })
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: isoDateField,
    category: z.enum(['Release', 'Engineering', 'Update', 'R&D']),
    plugin: z.string().optional(),
    readTime: z.string().default('4 min read'),
    featured: z.boolean().default(false)
  })
});

export const collections = { docs, news };
