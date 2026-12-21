# nrp114.github.io

A dated list of things I'm thinking about. Built with [Astro](https://astro.build), hosted on GitHub Pages at <https://nrp114.github.io>.

## Add a thought

Create a Markdown file in `src/content/thoughts`, named with the date and a short name:

```md
<!-- src/content/thoughts/2026-12-14-on-latency.md -->
---
title: On latency
---

Whatever you are thinking about.
```

- The date in the file name is the date shown in the list.
- The rest of the name becomes the address: `/thoughts/on-latency/`.
- Add `draft: true` under the title to keep it out of the published site.
- For images, use a folder (`2026-12-14-on-latency/index.md`) and put the images beside `index.md`.
- A picture sits on the right with the text flowing around it (full width on a phone). Put its line just above the paragraph it should sit beside.

Commit and push to `main`, and the site redeploys by itself in about a minute.

## Work on it locally

```sh
npm install      # once
npm run dev      # live preview at http://localhost:4321, drafts included
npm run build    # production build into dist/
```

## Where things are

| Path                     | What it holds                               |
| ------------------------ | ------------------------------------------- |
| `src/content/thoughts/`  | The thoughts, as Markdown                   |
| `src/data/profile.js`    | Name, intro line, LinkedIn address          |
| `src/styles/global.css`  | The whole design: Gruvbox Dark colors, type, spacing |
| `src/layouts/Base.astro` | Page shell: head tags, header, footer       |
| `src/pages/`             | The list page, the thought page, and the 404 |

## How it deploys

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`. In the repository settings, **Pages → Source** must be set to **GitHub Actions**.
