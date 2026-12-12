import { getCollection } from 'astro:content';

const DATE_PREFIX = /^(\d{4}-\d{2}-\d{2})-?/;

// "2026-12-11" in the list, "December 11, 2026" on the thought's own page.
const longDate = new Intl.DateTimeFormat('en', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/**
 * Published thoughts, newest first. Drafts are included only in development.
 * Each item: { entry, title, draft, date, isoDate, longDate, slug, href }.
 */
export async function getThoughts() {
	const entries = await getCollection('thoughts', ({ data }) => import.meta.env.DEV || !data.draft);

	const thoughts = entries.map((entry) => {
		const match = entry.id.match(DATE_PREFIX);
		const date = entry.data.date ?? (match ? new Date(`${match[1]}T00:00:00Z`) : undefined);
		if (!date || Number.isNaN(date.valueOf())) {
			throw new Error(
				`Thought "${entry.id}" has no date. Name the file YYYY-MM-DD-short-name.md or add "date:" to its header.`,
			);
		}
		// The address drops the date: 2026-12-11-on-latency.md -> /thoughts/on-latency/
		const slug = entry.id.replace(DATE_PREFIX, '') || entry.id;
		return {
			entry,
			title: entry.data.title,
			draft: entry.data.draft,
			date,
			isoDate: date.toISOString().slice(0, 10),
			longDate: longDate.format(date),
			slug,
			href: `/thoughts/${slug}/`,
		};
	});

	const seen = new Map();
	for (const thought of thoughts) {
		if (seen.has(thought.slug)) {
			throw new Error(
				`Two thoughts share the address "${thought.href}": "${seen.get(thought.slug)}" and "${thought.entry.id}". Rename one.`,
			);
		}
		seen.set(thought.slug, thought.entry.id);
	}

	return thoughts.sort((a, b) => b.date - a.date || b.entry.id.localeCompare(a.entry.id));
}
