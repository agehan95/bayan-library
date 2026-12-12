import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        date: z.coerce.date().optional(),
        speaker: z.string().optional(),
        sources: z.array(z.string()).default([]),
        reviewedBy: z.string().optional(),
        reviewedOn: z.coerce.date().optional(),
      }),
    }),
  }),
};
