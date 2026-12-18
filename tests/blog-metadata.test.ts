import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { PostSummary } from '../src/types/blog';
import { toPostSummary } from '../src/types/blog';
import { blogStructuredData } from '../src/utils/blog-metadata';
import { formatPostDate, getPostCategory } from '../src/utils/blog';
import { jsonLdScript, siteOrigin } from '../src/utils/seo';
import { reviewedRelease } from '../src/content/reviewed-releases';

const sample: PostSummary = {
  slug: 'sample',
  image_url: '/images/blog/sample/01.jpg',
  title: '충전할 때',
  description: '충전소 이용 방법',
  created_at: '2026-12-01T15:00:00Z',
  readingMinutes: 3,
};

test('article, visible category, dates and breadcrumb share a canonical URL', () => {
  const origin = siteOrigin('https://example.org/');
  const post = toPostSummary({
    ...sample,
    category: '충전 생활',
    modified_at: '2026-12-03T09:00:00+09:00',
    body: { raw: '답변' },
  });
  const [article, trail] = blogStructuredData(post, origin)['@graph'];
  assert.equal(article['@type'], 'BlogPosting');
  assert.equal(article.mainEntityOfPage, 'https://example.org/blog/sample');
  assert.equal(article.image, 'https://example.org/images/blog/sample/01.jpg');
  assert.equal(article.articleSection, getPostCategory(post));
  assert.equal(article.articleSection, '충전 생활');
  assert.equal(article.datePublished, sample.created_at);
  assert.equal(formatPostDate(article.datePublished), '2026.12.02');
  assert.equal(article.dateModified, post.modified_at);
  assert.equal(article.headline, sample.title);
  assert.equal(article.author.name, '전기차G');
  assert.equal(trail['@type'], 'BreadcrumbList');
  assert.deepEqual(
    trail.itemListElement.map((x) => x.item),
    [origin + '/', origin + '/blog', article.mainEntityOfPage]
  );
});

test('unmodified pages omit dateModified and untrusted text cannot close the JSON-LD script', () => {
  const malicious = { ...sample, title: '</script><script>alert(1)</script>' };
  const encoded = jsonLdScript(blogStructuredData(malicious, siteOrigin(undefined)));
  assert.equal(encoded.includes('<'), false);
  const article = JSON.parse(encoded)['@graph'][0];
  assert.equal(article.headline, malicious.title);
  assert.equal('dateModified' in article, false);
});

test('a fresh release, correction or reused slug always wins over a previous copy edit', () => {
  const published = {
    ...sample,
    slug: 'kia-ev6-front-wiper-service-position',
    created_at: '2026-12-17T00:00:00.000Z',
    title: '기아 EV6 앞유리 와이퍼를 세우고 교체하는 순서',
    description:
      '2026년형 국내 EV6 설명서를 기준으로 앞유리 와이퍼를 교체 위치로 옮기는 MIST 조작, 블레이드 분리와 장착, 교체 후 확인을 정리합니다.',
    body: [{ kind: 'heading', id: 'instructions' }],
  };
  const revised = reviewedRelease(published);
  assert.match(revised.description, /20초/);
  assert.equal(revised.created_at, published.created_at);
  assert.equal(revised.body, published.body);
  assert.equal(revised.category, '점검·정비');
  for (const patch of [
    { slug: 'new-slug' },
    { description: '새로 확인한 수정안' },
    { title: '새 제목' },
    { created_at: sample.created_at },
  ]) {
    const updated = { ...published, ...patch };
    assert.equal(reviewedRelease(updated), updated);
  }
});
