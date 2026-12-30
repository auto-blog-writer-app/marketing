export const POSTS_PER_PAGE = 6;

/** Anything that is not a positive whole number is page 1. */
export function parsePageNumber(value: string | string[] | undefined): number {
  const text = Array.isArray(value) ? value[0] : value;
  return text && /^[1-9]\d*$/.test(text) ? Number(text) : 1;
}

/** The address of the page that is really shown. Tracking parameters are never included. */
export function blogPagePath(page: number, postCount: number): string {
  const lastPage = Math.max(1, Math.ceil(postCount / POSTS_PER_PAGE));
  // With no posts the count is unknown, so trust the requested number.
  const shown = postCount > 0 ? Math.min(page, lastPage) : page;
  return shown > 1 ? `/blog?page=${shown}` : "/blog";
}
