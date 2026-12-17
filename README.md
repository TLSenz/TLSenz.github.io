# Thalium's Blog

A small personal blog built with [Astro](https://astro.build), Tailwind CSS and GitHub Pages. Live at [tlsenz.github.io](https://tlsenz.github.io).

## Commands

| Command           | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm install`     | Install dependencies                      |
| `npm run dev`     | Start local dev server at `localhost:4321`|
| `npm run build`   | Build the production site to `./dist/`    |
| `npm run preview` | Preview the build locally                 |
| `npm run check`   | Type-check the project (`astro check`)    |

## Writing a post

Add a Markdown file to `src/content/blog/`. The filename (without `.md`) becomes the URL slug.

```markdown
---
title: My Post Title
pubDate: 2026-10-08
description: One-sentence summary shown on the index page and in SEO/RSS.
author: Thalium        # optional, defaults to "Thalium"
tags: [linux, rust]    # optional
draft: false           # optional, true hides it from the site and RSS
---

Your content here.
```

## Archived notes

The notes in `src/content/learned/` and `src/content/notes/` are no longer published.
The [macOS importer](tools/learned-importer/README.md) still saves Markdown files locally.

## Translations

Posts can be translated by creating a copy with a two-letter locale suffix, e.g.
`my-post.md` (English, default) and `my-post.de.md` (German). Each language must be a
separate file; posts with the same base slug are linked as translations of each other.

## Deployment

Every push to `main` deploys the site to GitHub Pages (see `.github/workflows/deploy.yml`). `wrangler.jsonc` is the old Cloudflare Workers setup for blog.thethalium.ch.
