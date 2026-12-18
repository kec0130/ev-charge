import RSS from 'rss';
import { siteOrigin } from './seo';
import type { PostSummary } from '@/types/blog';

export default function renderRssFeed(input: PostSummary[]) {
  const baseURL = siteOrigin(process.env.NEXT_PUBLIC_BASE_URL);
  const posts = [...input].sort((a, b) => b.created_at.localeCompare(a.created_at));
  const latestPost = posts[0];

  const feedOptions = {
    title: '전기차G 블로그 | RSS 피드',
    description: '전기차 충전 요금과 이용 방법, 차종별 설정, 구매와 정비 정보를 전합니다.',
    site_url: baseURL,
    feed_url: `${baseURL}/rss.xml`,
    pubDate: latestPost ? new Date(latestPost.created_at) : undefined,
    image_url: `${baseURL}/logo.png`,
  };

  const feed = new RSS(feedOptions);

  posts.forEach((post) => {
    feed.item({
      title: post.title,
      description: post.description,
      url: `${baseURL}/blog/${post.slug}`,
      date: new Date(post.created_at),
    });
  });

  return feed.xml({ indent: true });
}
