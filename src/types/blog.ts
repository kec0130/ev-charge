import type { PostCategory } from '../utils/blog';

export type PostSummary = {
  title: string;
  description: string;
  slug: string;
  image_url: string;
  created_at: string;
  modified_at?: string;
  category?: PostCategory;
  readingMinutes: number;
};

export function toPostSummary(
  post: Omit<PostSummary, 'readingMinutes'> & { body: { raw: string } }
): PostSummary {
  return {
    title: post.title,
    description: post.description,
    slug: post.slug,
    image_url: post.image_url,
    created_at: post.created_at,
    ...(post.category && { category: post.category }),
    ...(post.modified_at && { modified_at: post.modified_at }),
    readingMinutes: Math.max(1, Math.ceil(post.body.raw.replace(/<[^>]*>/g, '').length / 650)),
  };
}
