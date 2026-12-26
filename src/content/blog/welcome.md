---
title: "Welcome to Drew's Blog"
description: "Why I started this blog and how it's built with Astro and GitHub Pages."
pubDate: 2026-12-26
tags: ["meta", "astro"]
---

Welcome! This is the first post on **Drew's Blog** — a place for notes, projects, and things I'm learning.

## How this blog works

Posts are plain Markdown files in `src/content/blog`. To add a new post, create a file like `src/content/blog/my-new-post.md` with frontmatter:

```md
---
title: "My new post"
description: "A short summary that appears in the post list."
pubDate: 2026-12-27
tags: ["notes"]
---

Write your post here. Markdown works as you'd expect: **bold**, _italics_,
lists, [links](https://astro.build), code blocks, and more.
```

### Frontmatter options

- `title` — post title (required)
- `description` — short summary shown on the home and blog pages (required)
- `pubDate` — publish date, e.g. `2026-12-27` (required)
- `updatedDate` — optional last-updated date
- `tags` — optional list of tags
- `draft` — set to `true` to keep a post visible in `npm run dev` but hidden in production builds

Pushing to `main` triggers GitHub Actions, which builds the site and deploys it to GitHub Pages.

Thanks for reading!
