import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { publishedPost, releaseHeaders, ReleaseStoreUnavailable, type ScheduledPost } from '@/utils/editorial-release';
import ScheduledPostDetail from '@/components/Blog/ScheduledPostDetail';
import { allPosts, Post } from 'contentlayer/generated';
import { PostSummary, toPostSummary } from '@/types/blog';

import PostDetail from '@/components/Blog/PostDetail';
import Metadata from '@/components/Common/Metadata';

const Post = (props: InferGetServerSidePropsType<typeof getServerSideProps>) => {
  if (props.unavailable) return <section className="mdx-prose"><h1>글을 잠시 불러올 수 없습니다</h1><p>잠시 뒤 다시 확인해 주세요.</p></section>;
  if (props.scheduled) {
    const post=props.scheduled;
    return <>
      <Metadata title={post.title} description={post.description} keywords={post.keywords} url={'/blog/'+post.slug} image={post.image_url} />
      <ScheduledPostDetail post={post}/>
    </>;
  }
  const {post,relatedPosts}=props;
  return (
    <>
      <Metadata
        title={post.title}
        description={post.description}
        keywords={post.keywords}
        url={`/blog/${post.slug}`}
        image={post.image_url}
      />
      <PostDetail post={post} relatedPosts={relatedPosts} />
    </>
  );
};

export default Post;

type Props =
  | {unavailable?:never; scheduled:ScheduledPost; post?:never; relatedPosts?:never}
  | {unavailable?:never; scheduled?:never; post:Post; relatedPosts:PostSummary[]}
  | {unavailable:true; scheduled?:never; post?:never; relatedPosts?:never};
export const getServerSideProps: GetServerSideProps<Props> = async ({params,res}) => {
  Object.entries(releaseHeaders).forEach(([k,v])=>res.setHeader(k,v));
  const post = allPosts.find((entry) => entry.slug === params?.slug);
  if (!post) {
    try {
      const scheduled=await publishedPost(params?.slug);
      return scheduled ? {props:{scheduled}} : {notFound:true};
    } catch (error) {
      if (!(error instanceof ReleaseStoreUnavailable)) throw error;
      res.statusCode=503;
      res.setHeader('Retry-After','60');
      return {props:{unavailable:true}};
    }
  }

  const keywords = post.keywords.split(',').map((keyword) => keyword.trim()).filter(Boolean);
  const relevance = (candidate: Post) => candidate.keywords.split(',')
    .filter((keyword) => keywords.includes(keyword.trim())).length;

  const relatedPosts = allPosts
    .filter((post) => post.slug !== params?.slug)
    .sort((a, b) => relevance(b) - relevance(a) || b.created_at.localeCompare(a.created_at))
    .slice(0, 3)
    .map(toPostSummary);

  return {
    props: {
      post,
      relatedPosts,
    },
  };
};
