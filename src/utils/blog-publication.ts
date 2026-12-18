import { allPosts } from 'contentlayer/generated';
import { reviewedRelease } from '@/content/reviewed-releases';
import { toPostSummary, type PostSummary } from '@/types/blog';
import { publishedList } from './editorial-release';

// Detail, archive, RSS and sitemap must agree. Never construct entries from
// the edits themselves, even when the publication service is unavailable.
export function localIndex() {
  return allPosts.map(toPostSummary);
}

export async function blogIndex(): Promise<PostSummary[]> {
  const posts = await publishedList(localIndex(), true);
  return posts.map((post) => reviewedRelease(post));
}

export function relatedArticles(post: {
  slug: string;
  keywords: string;
  related?: string[];
}): PostSummary[] {
  if (post.related?.length) {
    const selected = new Set(post.related);
    selected.delete(post.slug);
    return Array.from(selected)
      .map((slug) => allPosts.find((candidate) => candidate.slug === slug))
      .flatMap((candidate) => (candidate ? [toPostSummary(candidate)] : []))
      .slice(0, 3);
  }

  const keywords = new Set(
    post.keywords
      .split(',')
      .map((keyword) => keyword.trim())
      .filter(Boolean)
  );
  return allPosts
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate) => ({
      candidate,
      relevance: candidate.keywords.split(',').filter((word) => keywords.has(word.trim())).length,
    }))
    .filter(({ relevance }) => relevance > 0)
    .sort(
      (a, b) =>
        b.relevance - a.relevance || b.candidate.created_at.localeCompare(a.candidate.created_at)
    )
    .slice(0, 3)
    .map(({ candidate }) => toPostSummary(candidate));
}
