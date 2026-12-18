import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blogPageURL, getVisiblePageNumbers, parseBlogPage } from '../src/utils/blog-pagination';

test('each archive page has one address and no repeated or invalid page value', () => {
  assert.equal(blogPageURL(1), '/blog');
  assert.equal(blogPageURL(12), '/blog?page=12');
  assert.equal(parseBlogPage(undefined), 1);
  assert.equal(parseBlogPage('12'), 12);
  for (const bad of ['0', '01', '', '-3', '2.4', '2e1', '9007199254740992', ['1', '2']]) {
    assert.equal(parseBlogPage(bad), null);
  }
});

test('shows at most five contiguous pages around the current page', () => {
  assert.deepEqual(getVisiblePageNumbers(1, 23), [1, 2, 3, 4, 5]);
  assert.deepEqual(getVisiblePageNumbers(12, 23), [10, 11, 12, 13, 14]);
  assert.deepEqual(getVisiblePageNumbers(23, 23), [19, 20, 21, 22, 23]);

  for (let total = 1; total <= 30; total++) {
    for (let current = 1; current <= total; current++) {
      const pages = getVisiblePageNumbers(current, total);
      assert.equal(pages.length, Math.min(5, total));
      assert.ok(pages.includes(current));
      assert.ok(
        pages.every((page, index) => page >= 1 && page <= total && page === pages[0] + index)
      );
    }
  }
});

test('keeps only available page numbers after filtering the blog', () => {
  assert.deepEqual(getVisiblePageNumbers(1, 0), []);
  assert.deepEqual(getVisiblePageNumbers(1, 1), [1]);
  assert.deepEqual(getVisiblePageNumbers(1, 3), [1, 2, 3]);
});
