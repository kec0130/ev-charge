import { createHash } from 'node:crypto';
import { bodyEdits } from '../content/reviewed-bodies';
import { reviewedRelease } from '../content/reviewed-releases';
import { validateBody, type Block, type ScheduledPost } from './editorial-release';

// Image edits are captions only. Preserve published assets, credits and heading IDs.
type Editable = Exclude<Block, { kind: 'image' | 'heading' }>;
export type BodyEdit = {
  source: string;
  blocks: Record<number, Editable | string>;
  coverCredit?: { original: string; text: string };
};

export function applyBodyEdit(body: Block[], edit: BodyEdit): Block[] {
  // Do not reuse a positional edit after the publisher changes any block.
  const version = createHash('sha256').update(JSON.stringify(body)).digest('hex');
  if (version !== edit.source) return body;
  const next = body.slice();
  for (const [index, change] of Object.entries(edit.blocks)) {
    const original = body[Number(index)];
    if (typeof change === 'string') {
      if (original?.kind !== 'image') return body;
      next[Number(index)] = { ...original, caption: change };
    } else {
      if (original?.kind !== change.kind) return body;
      next[Number(index)] = change;
    }
  }
  return validateBody(next) ? next : body;
}

// Called only on a detail that has passed the publication and date gates.
export function reviewedArticle(published: ScheduledPost) {
  const post = reviewedRelease(published);
  const edit = bodyEdits[post.slug];
  if (post === published || !edit) return post;
  const body = applyBodyEdit(post.body, edit);
  if (body === post.body) return post;
  const credit = edit.coverCredit;
  return {
    ...post,
    body,
    coverCredit: credit && credit.original === post.coverCredit ? credit.text : post.coverCredit,
  };
}
