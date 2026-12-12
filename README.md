# nrp114.github.io

Personal site, built with [Astro](https://astro.build) and hosted on GitHub Pages at <https://nrp114.github.io>.

## Change what the site says

All the text on the home page lives in `src/data/profile.js`: name, tagline, about paragraphs, projects, and links. Edit it, commit, and push to `main`. The site redeploys by itself in about a minute.

## Work on it locally

```sh
npm install      # once
npm run dev      # live preview at http://localhost:4321
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## How it deploys

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`. In the repository settings, **Pages → Source** must be set to **GitHub Actions**.
