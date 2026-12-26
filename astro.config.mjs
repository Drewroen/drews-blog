// @ts-check
import { defineConfig } from 'astro/config';

// Custom domain configured via public/CNAME (drews.blog).
export default defineConfig({
  site: 'https://drews.blog',
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
