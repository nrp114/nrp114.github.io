import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each thought is a Markdown file in src/content/thoughts, named
// YYYY-MM-DD-short-name.md. The date comes from the file name.
// Use a folder (YYYY-MM-DD-short-name/index.md) to keep images beside it.
const thoughts = defineCollection({
	loader: glob({ base: './src/content/thoughts', pattern: '**/*.md' }),
	schema: z.object({
		title: z.string(),
		// Only needed to override the date in the file name.
		date: z.coerce.date().optional(),
		// Drafts show up in `npm run dev` but are left out of the published site.
		draft: z.boolean().default(false),
	}),
});

export const collections = { thoughts };
