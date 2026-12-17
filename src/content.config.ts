import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const hexColor = z.string().regex(/^#[0-9a-f]{6}$/i);

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
	schema: ({ image }) => z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		category: z.string().min(1),
		kind: z.enum(['internal', 'business', 'personal']),
		technologies: z.array(z.string().min(1)).default([]),
		order: z.number().int().nonnegative().default(100),
		featured: z.boolean().default(false),
		caseStudy: z.object({
			problem: z.string().min(1),
			contribution: z.string().min(1),
			outcome: z.string().min(1),
		}).optional(),
		accent: hexColor.default('#60a5fa'),
		glow: hexColor.default('#203e67'),
		cover: z.object({
			src: image(),
			alt: z.string().min(1),
		}).optional(),
		gallery: z.array(z.object({
			src: image(),
			alt: z.string().min(1),
			title: z.string().min(1),
			caption: z.string().min(1).optional(),
		})).default([]),
		illustration: z.object({
			label: z.string(),
			title: z.string(),
			metrics: z.tuple([z.string(), z.string(), z.string()]),
			variant: z.enum(['chart', 'table', 'question']),
		}).optional(),
	}),
});

export const collections = { projects };
