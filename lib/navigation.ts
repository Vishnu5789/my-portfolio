/**
 * Build a home-page section URL (e.g. /#contact).
 */
export function sectionHref(hash: string): string {
  const id = hash.startsWith("#") ? hash : `#${hash}`;
  return `/${id}`;
}

export function sectionId(href: string): string {
  return href.replace("#", "");
}
