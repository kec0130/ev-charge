import type { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { allPosts } from 'contentlayer/generated';
import { reviewedRelease } from '@/content/reviewed-releases';
import { type PostSummary, toPostSummary } from '@/types/blog';
import { relatedArticles } from '@/utils/blog-publication';
import {
  publishedPost,
  releaseHeaders,
  ReleaseStoreUnavailable,
  type ScheduledPost,
} from '@/utils/editorial-release';
import Mdx from '@/components/Blog/Mdx';
import PostDetail from '@/components/Blog/PostDetail';
import ScheduledPostDetail from '@/components/Blog/ScheduledPostDetail';
import Metadata from '@/components/Common/Metadata';

type LocalArticle = PostSummary & {
  code: string;
  keywords: string;
  coverSize: { width: number; height: number };
};
type Props =
  | { unavailable?: never; post: LocalArticle | ScheduledPost; relatedPosts: PostSummary[] }
  | { unavailable: true; post?: never; relatedPosts?: never };

export default function BlogPost(props: InferGetServerSidePropsType<typeof getServerSideProps>) {
  if (props.unavailable) {
    return (
      <section className='mdx-prose'>
        <h1>글을 잠시 불러올 수 없습니다</h1>
        <p>잠시 뒤 다시 확인해 주세요.</p>
      </section>
    );
  }

  const { post, relatedPosts } = props;
  return (
    <>
      <Metadata
        title={post.title}
        description={post.description}
        keywords={post.keywords}
        url={`/blog/${post.slug}`}
        image={post.image_url}
        imageSize={'coverSize' in post ? post.coverSize : undefined}
        article={post}
      />
      <PostDetail key={post.slug} post={post} relatedPosts={relatedPosts}>
        {'code' in post ? <Mdx code={post.code} /> : <ScheduledPostDetail post={post} />}
      </PostDetail>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async ({ params, res }) => {
  Object.entries(releaseHeaders).forEach(([k, v]) => res.setHeader(k, v));
  const local = allPosts.find((entry) => entry.slug === params?.slug);
  if (local) {
    const post: LocalArticle = {
      ...toPostSummary(local),
      keywords: local.keywords,
      code: local.body.code,
      coverSize: local.cover_size,
    };
    return { props: { post, relatedPosts: relatedArticles(local) } };
  }

  try {
    const published = await publishedPost(params?.slug);
    if (!published) return { notFound: true };
    const post = reviewedRelease(published);
    return { props: { post, relatedPosts: relatedArticles(post) } };
  } catch (error) {
    if (!(error instanceof ReleaseStoreUnavailable)) throw error;
    res.statusCode = 503;
    res.setHeader('Retry-After', '60');
    return { props: { unavailable: true } };
  }
};
