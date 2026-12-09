import {
  COLLECTION_GAP,
  MIN_INDEXABLE_MONTHS,
  USED_CAR_MODELS,
  type UsedCarBrandGroup,
  type UsedCarModel,
} from '../constants/usedCarModels';

export type UsedCarPriceRow = {
  name: string;
  min_price: number;
  max_price: number;
  created_at: string;
  image: string | null;
};

export type RelatedPost = {
  slug: string;
  title: string;
};

export type ModelPoint = {
  month: string;
  monthLabel: string;
  recordedOn: string;
  recordedOnLabel: string;
  sourceName: string;
  minPrice: number;
  maxPrice: number;
  priceLabel: string;
  image: string | null;
};

export type ModelPageContent = {
  slug: string;
  heading: string;
  title: string;
  description: string;
  keywords: string;
  indexable: boolean;
  monthCount: number;
  latestMonth: string;
  latestMonthLabel: string;
  recordedOn: string;
  recordedOnLabel: string;
  latestPoints: ModelPoint[];
  points: ModelPoint[];
  gapNote: string;
  namingNote: string;
  checklist: string[];
  relatedPosts: RelatedPost[];
  image: string | null;
  breadcrumb: Record<string, unknown>;
  dataset: Record<string, unknown>;
};

export type ModelSummary = {
  slug: string;
  heading: string;
  indexable: boolean;
  monthCount: number;
  latestMonth: string;
  latestMonthLabel: string;
  latestPriceLabel: string;
  recordedOnLabel: string;
};

export type SitemapEntry = {
  loc: string;
  lastmod?: string;
};

const CHECKLIST = [
  '이 페이지의 금액은 조사일에 본 온라인 매물 호가의 최저와 최고입니다. 연식, 주행거리, 트림, 옵션, 사고 이력을 맞춘 실거래가가 아닙니다.',
  '제조사 기준으로 고전압 배터리 보증이 얼마나 남았는지, 중고로 명의가 바뀌어도 보증이 이어지는지 확인합니다.',
  '진단 자료에서 배터리 상태(SOH), 급속충전 비중, 리콜 수리 완료 여부를 요청합니다.',
  '같은 차명 아래 배터리 용량과 구동방식(2WD/4WD)이 섞여 있습니다. 매물 사양을 가격 범위와 따로 비교합니다.',
  '계약 전에는 사고·침수·특수 이력과 지금 올라온 매물을 공식 조회와 거래 사이트에서 다시 확인합니다.',
];

const GROUP_CHECK: Record<UsedCarBrandGroup, string> = {
  hyundai: '블루링크 무상 이용이 새 차주에게 이어지는지, 남은 기간은 얼마인지 확인합니다.',
  kia: '기아 커넥트 무상 기간과, 인증중고라면 점검 항목이 무엇인지 확인합니다.',
  genesis: '제네시스 커넥티드 서비스 무상 기간이 남아 있는지 확인합니다.',
  tesla: '배터리와 구동장치 보증 잔여와 함께, 소프트웨어 옵션이 그 차량에 포함되는지 확인합니다.',
  chevrolet: '배터리 보증 잔여와 함께, 볼트 EV와 EUV 중 어느 쪽인지 확인합니다.',
};

export function normalizeUsedCarName(name: string) {
  return name.normalize('NFKC').toLowerCase().replace(/[\s·.\-_/()]/g, '');
}

export function formatMonthLabel(month: string) {
  const [year, monthNumber] = month.split('-');
  return `${year}년 ${Number(monthNumber)}월`;
}

export function formatRecordedDate(date: string) {
  const [year, monthNumber, day] = date.split('-');
  return `${year}년 ${Number(monthNumber)}월 ${Number(day)}일`;
}

export function formatPriceRange(minPrice: number, maxPrice: number) {
  return `${minPrice.toLocaleString('ko-KR')} ~ ${maxPrice.toLocaleString('ko-KR')}만 원`;
}

export function siteOrigin(baseUrl: string | undefined) {
  const trimmed = (baseUrl || '').trim().replace(/\/$/, '');
  return trimmed || 'https://ev-charge.chaechae.life';
}

export function findAliasCollisions() {
  const seen = new Map<string, string>();
  const collisions: string[] = [];
  for (const model of USED_CAR_MODELS) {
    for (const alias of model.aliases) {
      const key = normalizeUsedCarName(alias);
      const previous = seen.get(key);
      if (previous && previous !== model.slug) collisions.push(`${key}: ${previous} vs ${model.slug}`);
      else seen.set(key, model.slug);
    }
  }
  return collisions;
}

let aliasMap: Map<string, UsedCarModel> | undefined;

function aliasIndex() {
  if (aliasMap) return aliasMap;
  const collisions = findAliasCollisions();
  if (collisions.length) {
    throw new Error(`중고차 차종 별칭이 겹칩니다: ${collisions.join(', ')}`);
  }
  aliasMap = new Map();
  for (const model of USED_CAR_MODELS) {
    for (const alias of model.aliases) aliasMap.set(normalizeUsedCarName(alias), model);
  }
  return aliasMap;
}

export function getUsedCarModelBySlug(slug: string) {
  return USED_CAR_MODELS.find((model) => model.slug === slug);
}

export function getUsedCarModelByName(name: string) {
  return aliasIndex().get(normalizeUsedCarName(name));
}

function recordedMonth(createdAt: string) {
  const month = createdAt.slice(0, 7);
  return /^\d{4}-\d{2}$/.test(month) ? month : null;
}

function recordedDay(createdAt: string) {
  const date = createdAt.slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
}

type AggregatedPoint = ModelPoint & { createdAt: string };

function collectPoints(model: UsedCarModel, rows: UsedCarPriceRow[]) {
  const keys = new Set(model.aliases.map(normalizeUsedCarName));
  const grouped = new Map<string, AggregatedPoint>();

  for (const row of rows) {
    if (!keys.has(normalizeUsedCarName(row.name))) continue;
    const month = recordedMonth(row.created_at);
    const recordedOn = recordedDay(row.created_at);
    if (!month || !recordedOn) continue;
    if (!Number.isFinite(row.min_price) || !Number.isFinite(row.max_price)) continue;

    const id = `${month}\0${row.name}`;
    const current = grouped.get(id);
    if (!current) {
      grouped.set(id, {
        month,
        monthLabel: formatMonthLabel(month),
        recordedOn,
        recordedOnLabel: formatRecordedDate(recordedOn),
        sourceName: row.name,
        minPrice: row.min_price,
        maxPrice: row.max_price,
        priceLabel: formatPriceRange(row.min_price, row.max_price),
        image: row.image && row.image.startsWith('https://') ? row.image : null,
        createdAt: row.created_at,
      });
      continue;
    }

    current.minPrice = Math.min(current.minPrice, row.min_price);
    current.maxPrice = Math.max(current.maxPrice, row.max_price);
    current.priceLabel = formatPriceRange(current.minPrice, current.maxPrice);
    if (row.created_at >= current.createdAt) {
      current.createdAt = row.created_at;
      current.recordedOn = recordedOn;
      current.recordedOnLabel = formatRecordedDate(recordedOn);
      if (row.image && row.image.startsWith('https://')) current.image = row.image;
    } else if (!current.image && row.image && row.image.startsWith('https://')) {
      current.image = row.image;
    }
  }

  return Array.from(grouped.values()).sort((a, b) => {
    if (a.month === b.month) return a.sourceName.localeCompare(b.sourceName, 'ko');
    return a.month < b.month ? -1 : 1;
  });
}

function gapNoteFor(months: string[]) {
  const beforeGap = months.some((month) => month < COLLECTION_GAP.start);
  const afterGap = months.some((month) => month > COLLECTION_GAP.end);
  if (beforeGap && afterGap) {
    return '2024년 6월부터 2026년 10월까지는 이 사이트가 가격을 수집하지 않았습니다. 표에 달이 빠져 있는 것은 그 달의 가격이 0원이라는 뜻이 아니라 조사 공백입니다.';
  }
  if (!beforeGap && afterGap) {
    return '이 차종은 최근 조사부터 기록에 있습니다. 2023년 9월부터 2024년 5월 자료에는 없고, 2024년 6월부터 2026년 10월까지는 수집하지 않았습니다. 비어 있는 달은 가격이 0원이라는 뜻이 아닙니다.';
  }
  return '이 차종의 기록은 2024년 5월 이전뿐입니다. 2024년 6월부터 2026년 10월까지는 수집하지 않았고, 그 이후 조사에는 이 이름이 없습니다. 비어 있는 달은 가격이 0원이라는 뜻이 아닙니다.';
}

function namingNoteFor(model: UsedCarModel, points: ModelPoint[]) {
  if (model.namingNote) return model.namingNote;
  const names: string[] = [];
  for (const point of points) {
    if (!names.includes(point.sourceName)) names.push(point.sourceName);
  }
  if (names.length === 1) return `가격은 ‘${names[0]}’라는 조사명으로 기록되어 있습니다.`;
  return `다음 조사명을 한 차종으로 모았습니다: ${names.join(', ')}.`;
}

function checklistFor(group: UsedCarBrandGroup) {
  return [...CHECKLIST, GROUP_CHECK[group]];
}

export function buildModelPage(
  model: UsedCarModel,
  rows: UsedCarPriceRow[],
  posts: RelatedPost[],
  baseUrl: string | undefined,
): ModelPageContent | null {
  const points = collectPoints(model, rows);
  if (!points.length) return null;

  const months = Array.from(new Set(points.map((point) => point.month))).sort();
  const latestMonth = months[months.length - 1];
  const latestPoints = points.filter((point) => point.month === latestMonth);
  const recordedOn = latestPoints.reduce(
    (latest, point) => (point.recordedOn > latest ? point.recordedOn : latest),
    latestPoints[0].recordedOn,
  );
  const indexable = months.length >= MIN_INDEXABLE_MONTHS;
  const origin = siteOrigin(baseUrl);
  const pageUrl = `${origin}/used-cars/model/${model.slug}`;
  const rangeText = latestPoints
    .map((point) =>
      latestPoints.length > 1 ? `${point.sourceName} ${point.priceLabel}` : point.priceLabel,
    )
    .join(', ');
  const description = `${formatMonthLabel(latestMonth)} 조사 기준 ${model.heading} 중고 매물 호가는 ${rangeText}입니다. 실거래가가 아닌 온라인 매물 호가의 최저·최고입니다.`;
  const keywords = [
    `${model.heading} 중고`,
    `${model.heading} 중고 시세`,
    `${model.heading} 중고 가격`,
    '중고 전기차 시세',
  ];
  const titles = new Map(posts.map((post) => [post.slug, post.title]));
  const image =
    latestPoints.find((point) => point.image)?.image ||
    [...points].reverse().find((point) => point.image)?.image ||
    null;
  const publishedPoints: ModelPoint[] = points.map(
    ({ createdAt: _createdAt, ...point }) => point,
  );
  const publishedLatest = publishedPoints.filter((point) => point.month === latestMonth);

  return {
    slug: model.slug,
    heading: model.heading,
    title: `${model.heading} 중고 시세 · 가격 추이 (${latestMonth} 기준)`,
    description,
    keywords: keywords.join(', '),
    indexable,
    monthCount: months.length,
    latestMonth,
    latestMonthLabel: formatMonthLabel(latestMonth),
    recordedOn,
    recordedOnLabel: formatRecordedDate(recordedOn),
    latestPoints: publishedLatest,
    points: publishedPoints,
    gapNote: gapNoteFor(months),
    namingNote: namingNoteFor(model, points),
    checklist: checklistFor(model.group),
    relatedPosts: model.relatedSlugs.flatMap((slug) => {
      const title = titles.get(slug);
      return title ? [{ slug, title }] : [];
    }),
    image,
    breadcrumb: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '홈', item: `${origin}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: '중고 전기차 시세',
          item: `${origin}/used-cars/model`,
        },
        { '@type': 'ListItem', position: 3, name: model.heading, item: pageUrl },
      ],
    },
    dataset: {
      '@context': 'https://schema.org',
      '@type': 'Dataset',
      name: `${model.heading} 중고 매물 호가 범위`,
      description: `${description} ${gapNoteFor(months)}`,
      url: pageUrl,
      inLanguage: 'ko',
      keywords,
      creator: { '@type': 'Organization', name: '전기차G', url: origin },
      temporalCoverage: `${months[0]}/${latestMonth}`,
      dateModified: recordedOn,
      isAccessibleForFree: true,
      spatialCoverage: { '@type': 'Place', name: '대한민국' },
      variableMeasured: ['온라인 매물 최저 호가(만원)', '온라인 매물 최고 호가(만원)'],
      measurementTechnique: '온라인 중고 매물 호가의 최저·최고를 월별로 조사',
    },
  };
}

export function buildModelSummaries(rows: UsedCarPriceRow[]) {
  return USED_CAR_MODELS.flatMap((model) => {
    const page = buildModelPage(model, rows, [], undefined);
    if (!page) return [];
    const summary: ModelSummary = {
      slug: page.slug,
      heading: page.heading,
      indexable: page.indexable,
      monthCount: new Set(page.points.map((point) => point.month)).size,
      latestMonth: page.latestMonth,
      latestMonthLabel: page.latestMonthLabel,
      latestPriceLabel: page.latestPoints
        .map((point) =>
          page.latestPoints.length > 1 ? `${point.sourceName} ${point.priceLabel}` : point.priceLabel,
        )
        .join(' · '),
      recordedOnLabel: page.recordedOnLabel,
    };
    return [summary];
  });
}

export function listSurveyMonths(rows: UsedCarPriceRow[]) {
  const months = new Set<string>();
  for (const row of rows) {
    const month = recordedMonth(row.created_at);
    if (month) months.add(month);
  }
  return Array.from(months).sort().reverse();
}

export function usedCarSitemapEntries(rows: UsedCarPriceRow[]): SitemapEntry[] {
  const monthModified = new Map<string, string>();
  for (const row of rows) {
    const month = recordedMonth(row.created_at);
    const date = recordedDay(row.created_at);
    if (!month || !date) continue;
    const previous = monthModified.get(month);
    if (!previous || date > previous) monthModified.set(month, date);
  }

  const entries: SitemapEntry[] = Array.from(monthModified.keys())
    .sort()
    .reverse()
    .map((month) => ({ loc: `/used-cars/${month}`, lastmod: monthModified.get(month) }));

  const models = USED_CAR_MODELS.flatMap((model) => {
    const points = collectPoints(model, rows);
    if (!points.length) return [];
    const months = new Set(points.map((point) => point.month));
    const lastmod = points.reduce(
      (latest, point) => (point.recordedOn > latest ? point.recordedOn : latest),
      points[0].recordedOn,
    );
    return [{ slug: model.slug, indexable: months.size >= MIN_INDEXABLE_MONTHS, lastmod }];
  });

  if (models.length) {
    const lastmod = models.reduce(
      (latest, model) => (model.lastmod > latest ? model.lastmod : latest),
      models[0].lastmod,
    );
    entries.push({ loc: '/used-cars/model', lastmod });
  }

  for (const model of models) {
    if (!model.indexable) continue;
    entries.push({ loc: `/used-cars/model/${model.slug}`, lastmod: model.lastmod });
  }
  return entries;
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function renderSitemapXml(baseUrl: string | undefined, entries: SitemapEntry[]) {
  const origin = siteOrigin(baseUrl);
  const body = entries
    .map((entry) => {
      const lastmod = entry.lastmod ? `\n        <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '';
      return `      <url>\n        <loc>${escapeXml(`${origin}${entry.loc}`)}</loc>${lastmod}\n      </url>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
