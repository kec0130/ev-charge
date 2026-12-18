const MAX_VISIBLE_PAGES = 5;
export const BLOG_PAGE_SIZE = 6;

export function blogPageURL(page: number) {
  return page === 1 ? '/blog' : `/blog?page=${page}`;
}

export function parseBlogPage(input: string | string[] | undefined) {
  if (input === undefined) return 1;
  if (typeof input !== 'string' || !/^[1-9]\d*$/.test(input)) return null;
  const page = Number(input);
  return Number.isSafeInteger(page) ? page : null;
}

export function getVisiblePageNumbers(current: number, total: number): number[] {
  const count = Math.min(total, MAX_VISIBLE_PAGES);
  const first = Math.max(1, Math.min(current - Math.floor(count / 2), total - count + 1));

  return Array.from({ length: count }, (_, offset) => first + offset);
}
