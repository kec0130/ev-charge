import { type ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import type { PostSummary } from '@/types/blog';
import { formatPostDate, getPostCategory } from '@/utils/blog';
import Icon from '../Common/Icon';
import { MapGuideCard } from '../Common/GuideSidebar';
import BlogInarticleAds from '../Common/AdSense/BlogInarticleAds';

export default function PostDetail({
  post,
  relatedPosts,
  children,
}: {
  post: PostSummary;
  relatedPosts: PostSummary[];
  children: ReactNode;
}) {
  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);
  const [active, setActive] = useState('');
  useEffect(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>('.mdx-prose h2[id], .mdx-prose h3[id]')
    ).filter((node) => !['목차', 'intro'].includes(node.id));
    setHeadings(nodes.map((node) => ({ id: node.id, text: node.textContent || '' })));
    setActive(nodes[0]?.id || '');
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-90px 0px -65% 0px' }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [post.slug]);
  const toc = (
    <ol className='toc-list'>
      {headings.map((heading, i) => (
        <li key={heading.id}>
          <a
            href={`#${heading.id}`}
            className={active === heading.id ? 'active' : ''}
            onClick={() => setActive(heading.id)}
          >
            <span>{i + 1}</span>
            {heading.text}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <div className='article-layout'>
      <article aria-labelledby='article-title'>
        <nav className='breadcrumb' aria-label='현재 위치'>
          <Link href='/'>전기차G</Link>
          <span aria-hidden='true'>/</span>
          <Link href='/blog'>블로그</Link>
        </nav>
        <div className='post-tags'>
          <span className='tag'>{getPostCategory(post)}</span>
        </div>
        <h1 className='article-title' id='article-title'>
          {post.title}
        </h1>
        <p className='article-meta'>
          {post.slug === 'ev-charge-introduction' ? (
            <span>전기차G</span>
          ) : (
            <Link href='/blog/ev-charge-introduction' rel='author'>
              전기차G
            </Link>
          )}
          <span>
            발행 <time dateTime={post.created_at}>{formatPostDate(post.created_at)}</time>
          </span>
          {post.modified_at && (
            <span>
              수정 <time dateTime={post.modified_at}>{formatPostDate(post.modified_at)}</time>
            </span>
          )}
          <span>{post.readingMinutes}분 읽기</span>
        </p>
        <p className='article-notice'>
          가격·지원 제도와 차량 사양은 글에 표시된 시점과 연식을 기준으로 합니다.
        </p>
        <section className='article-summary'>
          <h2>핵심 요약</h2>
          <p>{post.description}</p>
        </section>
        <BlogInarticleAds key={`${post.slug}-top`} placement='top' />
        {headings.length > 0 && (
          <details className='mobile-toc'>
            <summary>목차 · {headings.length}개 항목</summary>
            {toc}
          </details>
        )}
        {children}
        <div className='article-mobile-guide'>
          <MapGuideCard />
        </div>
        <BlogInarticleAds key={`${post.slug}-bottom`} placement='bottom' />
        <Link href='/blog' className='article-back'>
          <Icon name='back' size={17} />
          블로그 목록으로
        </Link>
      </article>
      <aside className='article-sidebar'>
        {headings.length > 0 && (
          <section className='aside-card article-toc'>
            <h2>목차</h2>
            {toc}
          </section>
        )}
        <MapGuideCard />
        {relatedPosts.length > 0 && (
          <section className='aside-card related-links'>
            <h2>함께 읽으면 좋은 글</h2>
            {relatedPosts.map((related) => (
              <Link key={related.slug} href={`/blog/${related.slug}`}>
                <Icon name='document' size={17} />
                {related.title}
                <Icon name='chevron' size={14} />
              </Link>
            ))}
          </section>
        )}
      </aside>
    </div>
  );
}
