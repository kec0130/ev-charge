import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { HUB_SERIES_START, MIN_TREND_MONTHS, USED_CAR_MODELS } from '../src/constants/usedCarModels';
import {
  buildModelPage,
  findAliasCollisions,
  getUsedCarModelByName,
  jsonLdScript,
  renderSitemapXml,
  usedCarSitemapEntries,
  type UsedCarPriceRow,
} from '../src/utils/usedCarModels';

const row = (name: string, month: string, min: number, max: number, day = '15'): UsedCarPriceRow => ({
  name,
  min_price: min,
  max_price: max,
  created_at: `${month}-${day}T10:00:00`,
  image: null,
});

const postsFor = (slug: string) => {
  const model = USED_CAR_MODELS.find((item) => item.slug === slug);
  return (model?.relatedSlugs || []).map((related) => ({ slug: related, title: `글 ${related}` }));
};

function schemaTypes(value: unknown, found: string[] = []): string[] {
  if (Array.isArray(value)) {
    value.forEach((item) => schemaTypes(item, found));
    return found;
  }
  if (!value || typeof value !== 'object') return found;
  const record = value as Record<string, unknown>;
  if (typeof record['@type'] === 'string') found.push(record['@type']);
  Object.values(record).forEach((item) => schemaTypes(item, found));
  return found;
}

test('aliases are unique, url-safe, and do not swallow a different model', () => {
  assert.deepEqual(findAliasCollisions(), []);
  const slugs = USED_CAR_MODELS.map((model) => model.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);

  assert.equal(getUsedCarModelByName('현대 아이오닉 5')?.slug, 'ioniq-5');
  assert.equal(getUsedCarModelByName('현대 아이오닉5')?.slug, 'ioniq-5');
  assert.equal(getUsedCarModelByName('테슬라 모델Y')?.slug, 'model-y');
  assert.equal(getUsedCarModelByName('테슬라 MODEL Y')?.slug, 'model-y');
  assert.equal(getUsedCarModelByName('기아 디올뉴니로')?.slug, 'niro-ev');
  assert.equal(getUsedCarModelByName('기아 니로 EV')?.slug, 'niro-ev');

  assert.equal(getUsedCarModelByName('현대 아이오닉6')?.slug, 'ioniq-6');
  assert.equal(getUsedCarModelByName('현대 아이오닉9'), undefined);
  assert.equal(getUsedCarModelByName('현대 아이오닉 일렉트릭'), undefined);
  assert.equal(getUsedCarModelByName('현대 아이오닉5 N'), undefined);
  assert.equal(getUsedCarModelByName('기아 니로 플러스'), undefined);
  assert.equal(getUsedCarModelByName('테슬라 MODEL 3')?.slug, 'model-3');
  assert.equal(getUsedCarModelByName('테슬라 MODEL X')?.slug, 'model-x');
  assert.notEqual(getUsedCarModelByName('기아 EV6 GT')?.slug, 'ev6');
});

test('hubs ignore surveys before 2026-11 and keep old and new names apart', () => {
  assert.equal(HUB_SERIES_START, '2026-11-01');
  const page = buildModelPage(
    USED_CAR_MODELS.find((model) => model.slug === 'niro-ev')!,
    [
      row('기아 디올뉴니로', '2024-05', 2680, 4100, '07'),
      row('기아 디올뉴니로', '2026-10', 2000, 3000, '31'),
      row('기아 디올뉴니로', '2026-11', 1470, 3250, '23'),
      row('기아 니로 EV', '2026-11', 1090, 2599, '23'),
      row('기아 니로 플러스', '2026-11', 1299, 2680, '23'),
    ],
    postsFor('niro-ev'),
    'https://ev-charge.chaechae.life',
  );
  assert.ok(page);
  assert.equal(page?.showTrend, false);
  assert.equal(page?.monthCount, 1);
  assert.equal(page?.latestMonth, '2026-11');
  assert.equal(page?.title, '니로 EV 중고 시세 · 가격 추이 (2026-11 기준)');
  assert.equal(page?.latestPoints.length, 2);
  assert.deepEqual(
    page?.points.map((point) => point.month),
    ['2026-11', '2026-11'],
  );
  assert.equal(page?.points.some((point) => point.minPrice === 2680), false);
  assert.equal(page?.points.some((point) => point.sourceName === '기아 니로 플러스'), false);
  assert.equal(JSON.stringify(page).includes('2024'), false);
  assert.equal(JSON.stringify(page).includes('수집하지'), false);
  assert.match(page?.description || '', /실거래가가 아닌/);
  assert.equal(page?.dataset.temporalCoverage, '2026-11');
  assert.equal(page?.relatedPosts[0]?.slug, 'used-ev-battery-warranty-transfer');
});

test('a second survey month shows the trend, and one month stays in the sitemap', () => {
  assert.equal(MIN_TREND_MONTHS, 2);
  const rows = [
    row('기아 EV3', '2026-11', 2670, 4380, '23'),
    row('현대 아이오닉5', '2023-09', 3100, 4880),
    row('현대 아이오닉5', '2024-05', 2400, 4050, '07'),
    row('현대 아이오닉5', '2026-11', 1599, 5650, '23'),
    row('현대 아이오닉5', '2026-12', 1500, 5400, '20'),
  ];
  const ev3 = buildModelPage(
    USED_CAR_MODELS.find((model) => model.slug === 'ev3')!,
    rows,
    [],
    'https://ev-charge.chaechae.life/',
  );
  assert.equal(ev3?.showTrend, false);
  assert.equal(ev3?.monthCount, 1);
  assert.equal(ev3?.title, 'EV3 중고 시세 · 가격 추이 (2026-11 기준)');
  assert.equal(ev3?.relatedPosts.length, 0);
  assert.equal(JSON.stringify(ev3).includes('수집하지'), false);

  const ioniq = buildModelPage(
    USED_CAR_MODELS.find((model) => model.slug === 'ioniq-5')!,
    rows,
    postsFor('ioniq-5'),
    'https://ev-charge.chaechae.life',
  );
  assert.equal(ioniq?.showTrend, true);
  assert.deepEqual(
    ioniq?.points.map((point) => point.month),
    ['2026-11', '2026-12'],
  );
  assert.equal(ioniq?.latestMonth, '2026-12');
  assert.equal(ioniq?.recordedOn, '2026-12-20');
  assert.equal(ioniq?.dataset.temporalCoverage, '2026-11/2026-12');
  const types = [...schemaTypes(ioniq?.breadcrumb), ...schemaTypes(ioniq?.dataset)];
  assert.ok(types.includes('BreadcrumbList'));
  assert.ok(types.includes('Dataset'));
  assert.equal(types.includes('Product'), false);
  assert.equal(types.includes('Offer'), false);
  assert.equal(jsonLdScript(ioniq?.dataset).includes('<'), false);
  assert.equal(JSON.stringify(ioniq).includes('2023-09'), false);
  assert.equal(JSON.stringify(ioniq).includes('2024-05'), false);

  const entries = usedCarSitemapEntries(rows);
  const locs = entries.map((entry) => entry.loc);
  assert.ok(locs.includes('/used-cars/model/ioniq-5'));
  assert.ok(locs.includes('/used-cars/model/ev3'));
  assert.ok(locs.includes('/used-cars/2023-09'));
  assert.equal(entries.find((entry) => entry.loc === '/used-cars/model/ioniq-5')?.lastmod, '2026-12-20');
  assert.equal(entries.find((entry) => entry.loc === '/used-cars/model/ev3')?.lastmod, '2026-11-23');
  assert.equal(entries.find((entry) => entry.loc === '/used-cars/2026-11')?.lastmod, '2026-11-23');
  assert.equal(entries.find((entry) => entry.loc === '/used-cars/model')?.lastmod, '2026-12-20');

  const xml = renderSitemapXml('https://ev-charge.chaechae.life', entries);
  assert.match(xml, /<loc>https:\/\/ev-charge\.chaechae\.life\/used-cars\/model\/ioniq-5<\/loc>/);
  assert.match(xml, /<loc>https:\/\/ev-charge\.chaechae\.life\/used-cars\/model\/ev3<\/loc>/);
  assert.match(xml, /<lastmod>2026-11-23<\/lastmod>/);
});

test('related guide files exist', () => {
  const slugs = Array.from(new Set(USED_CAR_MODELS.flatMap((model) => model.relatedSlugs)));
  slugs.forEach((slug) => {
    assert.equal(existsSync(`posts/${slug}.mdx`), true, slug);
  });
});
