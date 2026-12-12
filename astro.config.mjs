// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// The repo is named <username>.github.io, so the site lives at the root
	// of this URL and no `base` is needed.
	site: 'https://nrp114.github.io',
	markdown: {
		// Code blocks are plain, in the page's own colors, so they suit any palette.
		syntaxHighlight: false,
	},
});
