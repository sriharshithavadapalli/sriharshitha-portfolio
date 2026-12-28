/**
 * Prefixes a root-relative file path with the folder the site is served from.
 * The folder is "/" on Lovable hosting and "/<repository>/" on GitHub Pages.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
