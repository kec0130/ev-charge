import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import type { PostSummary } from '@/types/blog';
import { blogIndex, localIndex } from '@/utils/blog-publication';
import { BLOG_PAGE_SIZE, blogPageURL, parseBlogPage } from '@/utils/blog-pagination';
import { releaseHeaders, ReleaseStoreUnavailable } from '@/utils/editorial-release';
import Metadata from '@/components/Common/Metadata';
import BlogHome from '@/components/Blog/BlogHome';
import ErrorPage from '@/components/Common/ErrorPage';

const Blog = ({ posts, page }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  if (posts.length === 0) {
    return <ErrorPage text='게시글 목록을 불러올 수 없습니다.' />;
  }
  const suffix = page > 1 ? ` · ${page}페이지` : '';
  const first = posts[(page - 1) * BLOG_PAGE_SIZE];
  return (
    <>
      <Metadata
        title={`전기차 블로그${suffix}`}
        description={
          page === 1
            ? '충전소 찾기부터 충전 요금 계산, 차종별 기능 설정과 정비까지 전기차 운전자가 자주 묻는 질문에 답합니다.'
            : `전기차G 블로그 ${page}페이지에서 ‘${first.title}’ 등 전기차 이용 정보를 읽어보세요.`
        }
        keywords='전기차 블로그, 전기차 충전, 전기차 구매, 전기차 관리'
        url={blogPageURL(page)}
      />
      <BlogHome posts={posts} pageNumber={page} />
    </>
  );
};

export const getServerSideProps: GetServerSideProps<{
  posts: PostSummary[];
  page: number;
}> = async ({ query, res }) => {
  Object.entries(releaseHeaders).forEach(([k, v]) => res.setHeader(k, v));
  const page = parseBlogPage(query.page);
  if (!page) return { notFound: true };
  if (query.page === '1') return { redirect: { destination: '/blog', permanent: true } };

  // Keep serving the archive during a release-store outage. Never return a
  // permanent missing-page signal for an unconfirmed last page.
  let posts: PostSummary[];
  let complete = true;
  try {
    posts = await blogIndex();
  } catch (error) {
    if (!(error instanceof ReleaseStoreUnavailable)) throw error;
    posts = localIndex();
    complete = false;
  }
  if (page > Math.ceil(posts.length / BLOG_PAGE_SIZE)) {
    if (complete) return { notFound: true };
    res.statusCode = 503;
    res.setHeader('Retry-After', '60');
    return { props: { posts: [], page } };
  }
  posts.sort((a, b) => b.created_at.localeCompare(a.created_at));
  const introduction = posts.find((post) => post.slug === 'ev-charge-introduction');
  const orderedPosts = introduction
    ? [introduction, ...posts.filter((post) => post.slug !== introduction.slug)]
    : posts;

  return { props: { posts: orderedPosts, page } };
};

export default Blog;
