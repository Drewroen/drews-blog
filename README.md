# Drew's Blog

A simple Markdown blog built with [Astro](https://astro.build) and deployed to GitHub Pages.

Live at **https://drewroen.github.io/drews-blog/**

## Development

```bash
npm install
npm run dev      # start the dev server at http://localhost:4321/drews-blog/
npm run build    # build the static site to ./dist
npm run preview  # preview the production build locally
```

## Writing a post

Create a Markdown file in `src/content/blog/`, for example `src/content/blog/my-new-post.md`:

```md
---
title: "My new post"
description: "A short summary that appears in the post list."
pubDate: 2026-12-27
tags: ["notes"]
---

Your content here...
```

Optional frontmatter fields:

- `updatedDate` — date the post was last updated
- `draft: true` — visible in `npm run dev`, hidden in production builds

The filename becomes the URL slug, so `my-new-post.md` is served at `/blog/my-new-post/`.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages via
`.github/workflows/deploy.yml`. No manual build or deploy step is needed.

In the GitHub repository settings, **Pages → Build and deployment → Source** is set to
**GitHub Actions**.

## Changing the URL or using a custom domain

The site URL and base path are set in `astro.config.mjs`:

```js
export default defineConfig({
  site: 'https://drewroen.github.io',
  base: '/drews-blog',
});
```

- **Repo renamed** to something other than `drews-blog`: update `base` to `'/<new-repo-name>'`.
- **Renamed to `Drewroen.github.io`** (a user site): set `site: 'https://drewroen.github.io'` and remove `base`.
- **Custom domain** (e.g. `blog.example.com`): set `site: 'https://blog.example.com'`, set `base: '/'` (or remove it),
  and add a `CNAME` file containing `blog.example.com` to `public/`.

## Project structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages deployment
├── public/                        # static assets (favicon, etc.)
├── src/
│   ├── components/PostList.astro  # post list used on home and blog pages
│   ├── content/blog/              # Markdown posts
│   ├── content.config.ts          # blog collection schema
│   ├── layouts/BaseLayout.astro   # shared HTML shell
│   ├── pages/                     # routes: /, /blog/, /blog/[slug]/, 404
│   ├── styles/global.css          # site styles (light & dark mode)
│   └── utils/                     # date, URL, and post helpers
└── astro.config.mjs               # Astro configuration
```
