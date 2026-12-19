import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { applyBodyEdit, type BodyEdit } from '../src/utils/reviewed-article';
import { type Block } from '../src/utils/editorial-release';

const body: Block[] = [
  { kind: 'heading', id: 'cost', text: '충전 비용' },
  { kind: 'paragraph', items: [{ text: '원문' }] },
  ...['one.jpg', 'two.jpg', 'three.jpg'].map((file) => ({
    kind: 'image' as const,
    file,
    alt: '충전기',
    caption: '설명',
    credit: '전기차G',
    creditUrl: 'https://example.org/photo',
    licenseUrl: 'https://example.org/license',
    width: 1200,
    height: 800,
  })),
];

const edit: BodyEdit = {
  source: createHash('sha256').update(JSON.stringify(body)).digest('hex'),
  blocks: {
    1: { kind: 'paragraph', items: [{ text: '수정한 글' }] },
    2: '수정한 설명',
  },
};

test('a reviewed body changes only its selected text and keeps media and anchors', () => {
  const next = applyBodyEdit(body, edit);
  assert.deepEqual(next, [
    body[0],
    edit.blocks[1],
    { ...body[2], caption: edit.blocks[2] },
    ...body.slice(3),
  ]);
  assert.deepEqual(body[1], { kind: 'paragraph', items: [{ text: '원문' }] });
});

test('a stale edit or a block mismatch leaves the whole published body intact', () => {
  const revised = body.slice();
  revised[1] = { kind: 'paragraph', items: [{ text: '발행처가 고친 본문' }] };
  for (const other of [revised, body.slice().reverse(), body.slice(1)]) {
    assert.equal(applyBodyEdit(other, edit), other);
  }
  for (const index of [0, 1, 100]) {
    assert.equal(
      applyBodyEdit(body, { ...edit, blocks: { ...edit.blocks, [index]: '잘못된 사진 설명' } }),
      body
    );
  }
  assert.equal(
    applyBodyEdit(body, { ...edit, blocks: { 1: { kind: 'paragraph', items: [] } } }),
    body
  );
});
