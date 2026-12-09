import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next';
import { allPosts } from 'contentlayer/generated';
import { USED_CAR_MODELS, USED_CAR_REVALIDATE_SECONDS } from '@/constants/usedCarModels';
import Metadata from '@/components/Common/Metadata';
import { AdPanel } from '@/components/Common/GuideSidebar';
import ModelDetail from '@/components/UsedCars/ModelDetail';
import { listUsedCars } from '@/services/usedCars';
import { buildModelPage, getUsedCarModelBySlug, type ModelPageContent } from '@/utils/usedCarModels';

export default function UsedCarModelPage({
  page,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Metadata
        title={page.title}
        description={page.description}
        keywords={page.keywords}
        url={`/used-cars/model/${page.slug}`}
        image={page.image || undefined}
        robots={page.indexable ? undefined : 'noindex, follow'}
      />
      <ModelDetail page={page} />
      <AdPanel />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const rows = await listUsedCars();
  const posts = allPosts.map((post) => ({ slug: post.slug, title: post.title }));
  const paths = USED_CAR_MODELS.flatMap((model) => {
    const page = buildModelPage(model, rows, posts, process.env.NEXT_PUBLIC_BASE_URL);
    return page ? [{ params: { slug: model.slug } }] : [];
  });
  return { paths, fallback: 'blocking' };
};

export const getStaticProps: GetStaticProps<{ page: ModelPageContent }> = async ({ params }) => {
  const slug = params?.slug;
  const model = typeof slug === 'string' ? getUsedCarModelBySlug(slug) : undefined;
  if (!model) return { notFound: true, revalidate: USED_CAR_REVALIDATE_SECONDS };

  const rows = await listUsedCars();
  const page = buildModelPage(
    model,
    rows,
    allPosts.map((post) => ({ slug: post.slug, title: post.title })),
    process.env.NEXT_PUBLIC_BASE_URL,
  );
  if (!page) return { notFound: true, revalidate: USED_CAR_REVALIDATE_SECONDS };

  return { props: { page }, revalidate: USED_CAR_REVALIDATE_SECONDS };
};
