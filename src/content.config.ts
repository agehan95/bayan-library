import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const khutbahs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/khutbahs' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    speaker: z.string().optional(),
    tags: z.array(z.string()).default([]),
    summary: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const prep = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/prep' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string().default('General'),
    tags: z.array(z.string()).default([]),
    summary: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { khutbahs, prep };
