const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
const siteUrl = import.meta.env.SITE;

/** Build a URL path that respects the configured Astro `base`. */
export function href(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${basePath}${normalized}`;
}

/** Build an absolute URL for canonical links and social metadata. */
export function absoluteUrl(path = '/'): string {
  return new URL(href(path), siteUrl).href;
}
