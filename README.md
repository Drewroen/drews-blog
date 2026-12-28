# Drew's Blog

A simple Markdown blog built with [Astro](https://astro.build) and deployed to GitHub Pages.

Live at **https://drews.blog**

## Development

```bash
npm install
npm run dev      # start the dev server at http://localhost:4321/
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

## Publishing from Obsidian

Open `src/content/blog` in Obsidian (as a vault, or add the folder to an existing vault) and
write posts there — the markdown files land directly in the repo. `.obsidian/` is gitignored.

New posts: enable the core **Templates** plugin, set its template folder to `templates` and its
date format to `YYYY-MM-DD`, then run "Templates: Insert template" in a new note inside
`src/content/blog/` to fill in the frontmatter (`{{title}}` and `{{date}}` are substituted by
Obsidian). The template is `templates/post.md`.

Desktop: run `scripts/publish.sh "Post title"` — it commits changes under `src/content/blog`,
opens a PR, and squash-merges it; the Pages deploy then runs on its own.

Mobile: the **Obsidian Git** plugin can auto-commit and push to `main` on an interval
(needs the vault to be a git clone on the phone and a GitHub token with write access).
Direct pushes to `main` are allowed on this repo and trigger the deploy workflow, so no
PR step is involved.

## Deployment & custom domain

Every push to `main` builds the site and deploys it to GitHub Pages via
`.github/workflows/deploy.yml`. No manual build or deploy step is needed.

In the GitHub repository settings, **Pages → Build and deployment → Source** is set to
**GitHub Actions**, and the custom domain is **drews.blog**.

The custom domain is configured in two places:

- `astro.config.mjs`: `site: 'https://drews.blog'` (no `base`, since it's a root domain)
- `public/CNAME`: contains `drews.blog`

### DNS records (Porkbun)

The apex domain `drews.blog` needs GitHub Pages' A/AAAA records:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` (blank) | `185.199.108.153` |
| A | `@` (blank) | `185.199.109.153` |
| A | `@` (blank) | `185.199.110.153` |
| A | `@` (blank) | `185.199.111.153` |
| AAAA | `@` (blank) | `2606:50c0:8000::153` |
| AAAA | `@` (blank) | `2606:50c0:8001::153` |
| AAAA | `@` (blank) | `2606:50c0:8002::153` |
| AAAA | `@` (blank) | `2606:50c0:8003::153` |
| CNAME | `www` | `Drewroen.github.io` |

After DNS propagates, GitHub automatically issues an HTTPS certificate for the domain.

## Project structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages deployment
├── public/                        # static assets (favicon, etc.)
├── src/
│   ├── components/PostList.astro  # post list used on home and blog pages
│   ├── content/blog/              # Markdown posts
│   ├── content.config.ts          # blog collection schema
│   ├── layouts/BaseLayout.astro   # shared HTML shell
│   ├── pages/                     # routes: / (post list), /blog/[slug]/, 404
│   ├── styles/global.css          # site styles (light & dark mode)
│   └── utils/                     # date, URL, and post helpers
└── astro.config.mjs               # Astro configuration
```
