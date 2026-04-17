import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const software = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/software' }),
  schema: z.object({
    title: z.string(),
    os: z.enum(['windows','mac','linux']),
    category: z.string(),
    version: z.string(),
    size: z.string(),
    icon: z.string(),
    featured: z.boolean().default(false),
    date: z.date(),
    license: z.string().default('Full Version'),
    fileName: z.string().optional(),
    features: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })).optional(),
    requirements: z.array(z.object({
      component: z.string(),
      spec: z.string(),
    })).optional(),
    screenshots: z.array(z.string()).optional(),
    parts: z.array(z.object({
      size: z.string().optional(),
    })).optional(),
  })
});

export const collections = { software };