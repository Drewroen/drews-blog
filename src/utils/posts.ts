import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Drafts are visible in `npm run dev` but excluded from production builds. */
export function isPublished(post: Post): boolean {
  return import.meta.env.DEV || !post.data.draft;
}

export function sortByDateDesc(a: Post, b: Post): number {
  return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
