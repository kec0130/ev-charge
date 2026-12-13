import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { allPosts } from 'contentlayer/generated';
import { PostSummary, toPostSummary } from '@/types/blog';

import {publishedList,releaseHeaders} from '@/utils/editorial-release';
import Metadata from '@/components/Common/Metadata';
import BlogHome from '@/components/Blog/BlogHome';
import ErrorPage from '@/components/Common/ErrorPage';

const Blog = ({ posts }: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  if (posts.length === 0) {
    return <ErrorPage text='게시글 목록을 불러올 수 없습니다.' />;
  }

  return (
    <>
      <Metadata
        title='블로그'
        description='전기차와 관련된 유용한 정보를 알려드립니다.'
        keywords='전기차 블로그, 전기차 정보, 전기차 팁'
        url='/blog'
      />
      <BlogHome posts={posts} />
    </>
  );
};

export const getServerSideProps: GetServerSideProps<{ posts: PostSummary[] }> = async ({res}) => {
  Object.entries(releaseHeaders).forEach(([k,v])=>res.setHeader(k,v));
  const posts = (await publishedList(allPosts.map(toPostSummary))).sort((a, b) => b.created_at.localeCompare(a.created_at));
  const introduction = posts.find((post) => post.slug === 'ev-charge-introduction');
  const orderedPosts = introduction
    ? [introduction, ...posts.filter((post) => post.slug !== introduction.slug)]
    : posts;

  return {
    props: {
      posts: orderedPosts,
    },
  };
};

export default Blog;
