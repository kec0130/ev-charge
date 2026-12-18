import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  publishedList,
  publishedPost,
  ReleaseStoreUnavailable,
} from '../src/utils/editorial-release';

const asJson = (obj: unknown) => new Response(JSON.stringify(obj));

const row = {
  slug: 'kia-ev3-ipedal-reverse-parking',
  title: '예약 글',
  summary: '독자가 보는 글 요약',
  keywords: '후진 주차',
  minutes: 3,
  publishAt: Math.floor(Date.now() / 1000) - 60,
};

test('the release gate denies future and malformed entries even for a known slug', async (t) => {
  const future = { ...row, publishAt: Math.floor(Date.now() / 1000) + 3600 };
  const mock = t.mock.method(globalThis, 'fetch', async () => asJson({ entries: [future] }));
  await assert.rejects(publishedList([], true), ReleaseStoreUnavailable);
  assert.deepEqual(await publishedList([]), []);
  mock.mock.mockImplementation(async () => asJson(future));
  await assert.rejects(publishedPost(row.slug), ReleaseStoreUnavailable);
  mock.mock.mockImplementation(async () => asJson({ ...row, body: [] }));
  await assert.rejects(publishedPost(row.slug), ReleaseStoreUnavailable);
  mock.mock.mockImplementation(async () => new Response(null, { status: 404 }));
  assert.equal(await publishedPost(row.slug), undefined);
});

test('an unavailable reader keeps local articles separate and incomplete feeds fail closed', async (t) => {
  const local = {
    slug: row.slug,
    title: '기존 글',
    description: '요약',
    created_at: '2026-09-15',
    image_url: '/og.png',
    readingMinutes: 1,
  };
  const mock = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }));
  assert.deepEqual(await publishedList([local]), [local]);
  await assert.rejects(publishedList([local], true), ReleaseStoreUnavailable);
  await assert.rejects(publishedPost(row.slug), ReleaseStoreUnavailable);
  mock.mock.mockImplementation(async () => asJson({ entries: [row, row] }));
  assert.deepEqual(await publishedList([local], true), [local]);
  assert.equal((await publishedList([], true)).length, 1);
});
