// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://drewroen.github.io/drews-blog/
// If you later use a custom domain (or rename the repo to Drewroen.github.io),
// update `site` and set `base` to '/'.
export default defineConfig({
  site: 'https://drewroen.github.io',
  base: '/drews-blog',
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
