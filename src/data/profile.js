// Everything shown on the home page comes from this file.
// Edit it, commit, and push to main: the site redeploys by itself.

export const profile = {
	// Shown in the header, the browser tab, and the footer.
	name: 'nrp114',

	// One line under your name.
	tagline: 'Building things and writing them down.',

	// Each string is one paragraph in the About section.
	about: [
		'This site is brand new. A proper introduction is on the way.',
	],

	// Leave the list empty to hide the Projects section.
	projects: [
		{
			title: 'This website',
			description: 'A small static site built with Astro and hosted for free on GitHub Pages.',
			href: 'https://github.com/nrp114/nrp114.github.io',
			tags: ['Astro', 'GitHub Pages'],
		},
	],

	// Leave the list empty to hide the Elsewhere section.
	links: [
		{ label: 'GitHub', href: 'https://github.com/nrp114' },
	],
};
