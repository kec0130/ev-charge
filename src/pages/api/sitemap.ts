import type { NextApiRequest, NextApiResponse } from 'next';
import { allPosts } from 'contentlayer/generated';
import { listUsedCars } from '@/services/usedCars';
import { renderSitemapXml, usedCarSitemapEntries } from '@/utils/usedCarModels';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  let usedCarEntries;
  try {
    usedCarEntries = usedCarSitemapEntries(await listUsedCars());
  } catch {
    return res.status(503).send('Sitemap temporarily unavailable');
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/xml');
  res.setHeader('Cache-control', 'stale-while-revalidate, s-maxage=3600');
  res.end(
    renderSitemapXml(process.env.NEXT_PUBLIC_BASE_URL, [
      { loc: '' },
      { loc: '/blog' },
      ...allPosts.map((post) => ({ loc: `/blog/${post.slug}`, lastmod: post.created_at })),
      ...usedCarEntries,
    ]),
  );
}
