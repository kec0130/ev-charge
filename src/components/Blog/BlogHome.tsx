import { useMemo, useState } from 'react';
import Link from 'next/link';
import type { PostSummary } from '@/types/blog';
import { BLOG_CATEGORIES, BlogCategory, getPostCategory } from '@/utils/blog';
import { BLOG_PAGE_SIZE, blogPageURL, getVisiblePageNumbers } from '@/utils/blog-pagination';
import Icon from '../Common/Icon';
import GuideSidebar from '../Common/GuideSidebar';
import PostList from './PostList';

export default function BlogHome({
  posts,
  pageNumber,
}: {
  posts: PostSummary[];
  pageNumber: number;
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<BlogCategory>('전체');
  const [filterPage, setFilterPage] = useState(1);
  const isFiltered = Boolean(query) || category !== '전체';
  const page = isFiltered ? filterPage : pageNumber;
  const filtered = useMemo(
    () =>
      posts.filter(
        (post) =>
          (category === '전체' || getPostCategory(post) === category) &&
          (post.title + post.description)
            .toLowerCase()
            .replace(/\s/g, '')
            .includes(query.toLowerCase().replace(/\s/g, ''))
      ),
    [posts, query, category]
  );
  const pages = Math.ceil(filtered.length / BLOG_PAGE_SIZE);
  const visiblePages = getVisiblePageNumbers(page, pages);
  const changePage = (value: number) => {
    setFilterPage(value);
    document.getElementById('blog-results')?.scrollIntoView({ block: 'start' });
  };
  const pageLink = (value: number, label: string, children: React.ReactNode) => {
    const disabled = value < 1 || value > pages;
    const attrs = {
      'aria-label': label,
      'aria-current': page === value ? ('page' as const) : undefined,
    };
    if (disabled || isFiltered || value === page) {
      return (
        <button
          key={label}
          type='button'
          {...attrs}
          disabled={disabled}
          onClick={() => changePage(value)}
        >
          {children}
        </button>
      );
    }
    return (
      <Link key={label} href={blogPageURL(value)} {...attrs} prefetch={false}>
        {children}
      </Link>
    );
  };
  return (
    <>
      <div className='page-heading'>
        <div>
          <h1 className='page-title'>전기차 블로그</h1>
          <p className='page-description'>충전부터 중고차 구매까지, 알아두면 좋은 이야기</p>
        </div>
        <label className='search-field'>
          <Icon name='search' />
          <input
            type='search'
            aria-label='블로그 검색'
            placeholder='궁금한 내용을 검색하세요'
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setFilterPage(1);
            }}
          />
        </label>
      </div>
      <div className='category-list' aria-label='글 카테고리'>
        {BLOG_CATEGORIES.map((item) => (
          <button
            key={item}
            className='filter-chip'
            aria-pressed={category === item}
            onClick={() => {
              setCategory(item);
              setFilterPage(1);
            }}
          >
            {item}
          </button>
        ))}
      </div>
      <div className='content-columns'>
        <section id='blog-results' aria-label='게시글 목록' style={{ scrollMarginTop: 96 }}>
          {isFiltered && (
            <p className='result-count' role='status'>
              {filtered.length}개의 글을 찾았습니다.
            </p>
          )}
          {filtered.length ? (
            <PostList posts={filtered.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE)} />
          ) : (
            <div className='empty-state'>
              <Icon name='search' size={30} />
              <h2>검색 결과가 없습니다</h2>
              <p>다른 검색어나 카테고리로 찾아보세요.</p>
              <button
                className='outline-button'
                onClick={() => {
                  setQuery('');
                  setCategory('전체');
                  setFilterPage(1);
                }}
              >
                전체 글 보기
              </button>
            </div>
          )}
          {pages > 1 && (
            <nav className='pagination' aria-label='게시글 페이지'>
              {pageLink(page - 1, '이전 페이지', <Icon name='back' size={16} />)}
              {visiblePages.map((value) => pageLink(value, `${value}페이지`, value))}
              {pageLink(page + 1, '다음 페이지', <Icon name='chevron' size={16} />)}
            </nav>
          )}
        </section>
        <GuideSidebar />
      </div>
    </>
  );
}
