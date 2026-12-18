import Head from 'next/head';
import type { PostSummary } from '@/types/blog';
import { blogStructuredData } from '@/utils/blog-metadata';
import { jsonLdScript, siteOrigin } from '@/utils/seo';

interface Props {
  title?: string;
  description?: string;
  keywords?: string;
  url: string;
  image?: string;
  robots?: string;
  article?: PostSummary;
  imageSize?: { width: number; height: number };
}

const DEFAULT_META = {
  title: '전기차 충전소 찾기',
  description:
    '전기차 충전소 찾기. 전기차 충전소 조회. 실시간 전기차 충전소를 빠르고 쉽게 찾아드립니다. 사용자 위치 기반 시스템을 적용하여 전국 어디서든 편리하게 이용 가능합니다.',
  keywords: '전기차, 충전소, 전기차 충전소, 충전소 위치, 충전소 정보, 충전기 현황, 급속 충전',
  url: siteOrigin(process.env.NEXT_PUBLIC_BASE_URL),
  image: '/og.png',
};

const Metadata = ({
  title = DEFAULT_META.title,
  description = DEFAULT_META.description,
  keywords = DEFAULT_META.keywords,
  url,
  image = DEFAULT_META.image,
  robots,
  article,
  imageSize = image === DEFAULT_META.image ? { width: 1200, height: 630 } : undefined,
}: Props) => {
  const titleTemplate = `${title} - 전기차G`;
  const fullUrl = new URL(url, DEFAULT_META.url).href;
  const fullImageUrl = new URL(image, DEFAULT_META.url).href;

  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{titleTemplate}</title>
      <meta name='title' content={titleTemplate} />
      <meta name='description' content={description} />
      <meta name='keywords' content={keywords} />
      {robots ? <meta name='robots' content={robots} /> : null}
      <link rel='canonical' href={fullUrl} />
      {url.startsWith('/blog') && (
        <link rel='alternate' type='application/rss+xml' title='전기차G 블로그' href='/rss.xml' />
      )}
      {/* Open Graph / Facebook */}
      <meta property='og:type' content={article ? 'article' : 'website'} />
      <meta property='og:site_name' content='전기차G' />
      {article && <meta property='article:published_time' content={article.created_at} />}
      {article?.modified_at && (
        <meta property='article:modified_time' content={article.modified_at} />
      )}
      <meta property='og:url' content={fullUrl} />
      <meta property='og:title' content={titleTemplate} />
      <meta property='og:description' content={description} />
      <meta property='og:image' content={fullImageUrl} />
      {imageSize && <meta property='og:image:width' content={String(imageSize.width)} />}
      {imageSize && <meta property='og:image:height' content={String(imageSize.height)} />}
      <meta property='og:locale' content='ko_KR' />
      {/* Twitter */}
      <meta name='twitter:card' content='summary_large_image' />
      <meta name='twitter:url' content={fullUrl} />
      <meta name='twitter:title' content={titleTemplate} />
      <meta name='twitter:description' content={description} />
      <meta name='twitter:image' content={fullImageUrl} />
      {article && (
        <script
          type='application/ld+json'
          key='blog-structured-data'
          dangerouslySetInnerHTML={{ __html: jsonLdScript(blogStructuredData(article, fullUrl)) }}
        />
      )}
    </Head>
  );
};

export default Metadata;
