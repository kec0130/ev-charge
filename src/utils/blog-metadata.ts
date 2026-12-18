import type { PostSummary } from '../types/blog';
import { getPostCategory } from './blog';

export function blogStructuredData(post: PostSummary, baseURL: string) {
  const home = new URL('/', baseURL).href;
  const blog = new URL('/blog', home).href;
  const url = new URL('/blog/' + post.slug, home).href;
  const author = {
    '@type': 'Organization',
    '@id': home + '#organization',
    name: '전기차G',
    url: home,
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': url + '#article',
        url,
        mainEntityOfPage: url,
        headline: post.title,
        description: post.description,
        image: new URL(post.image_url, home).href,
        inLanguage: 'ko-KR',
        articleSection: getPostCategory(post),
        datePublished: post.created_at,
        ...(post.modified_at && { dateModified: post.modified_at }),
        author,
        publisher: { ...author, logo: new URL('/logo.png', home).href },
        isPartOf: { '@type': 'Blog', name: '전기차G 블로그', url: blog },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '전기차G', item: home },
          { '@type': 'ListItem', position: 2, name: '블로그', item: blog },
          { '@type': 'ListItem', position: 3, name: post.title, item: url },
        ],
      },
    ] as const,
  };
}
