/**
 * Prefixes an internal path with Astro's configured BASE_URL so links and
 * static assets resolve correctly under GitHub Pages subpaths (/GridlineLabs/).
 */
export function withBase(path: string): string {
  if (!path) return import.meta.env.BASE_URL;
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;

  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const cleanPath = path.replace(/^\/+/, '');
  if (!cleanPath) return base ? `${base}/` : '/';
  return base ? `${base}/${cleanPath}` : `/${cleanPath}`;
}

export function normalizeRoute(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  let stripped = path;
  if (base && stripped.startsWith(base)) {
    stripped = stripped.slice(base.length);
  }
  return '/' + stripped.replace(/^\/+|\/+$/g, '');
}
