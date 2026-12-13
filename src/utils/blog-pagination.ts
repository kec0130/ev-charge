const MAX_VISIBLE_PAGES = 5;

export function getVisiblePageNumbers(current: number, total: number): number[] {
  const count = Math.min(total, MAX_VISIBLE_PAGES);
  const first = Math.max(1, Math.min(current - Math.floor(count / 2), total - count + 1));

  return Array.from({ length: count }, (_, offset) => first + offset);
}
