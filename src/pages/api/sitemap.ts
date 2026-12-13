import {publishedList,releaseHeaders} from '@/utils/editorial-release';
import {toPostSummary} from '@/types/blog';
import type { NextApiRequest, NextApiResponse } from 'next';
import { allPosts } from 'contentlayer/generated';
import { listUsedCars } from '@/services/usedCars';
import { renderSitemapXml, usedCarSitemapEntries } from '@/utils/usedCarModels';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  Object.entries(releaseHeaders).forEach(([k,v])=>res.setHeader(k,v));
  let usedCarEntries, posts;
  try {
    [usedCarEntries, posts] = await Promise.all([
      listUsedCars().then(usedCarSitemapEntries),
      publishedList(allPosts.map(toPostSummary),true),
    ]);
  } catch {
    res.setHeader('Retry-After','60');
    return res.status(503).send('Sitemap temporarily unavailable');
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/xml');
  res.end(
    renderSitemapXml(process.env.NEXT_PUBLIC_BASE_URL, [
      { loc: '' },
      { loc: '/blog' },
      ...posts.map((post) => ({ loc: `/blog/${post.slug}`, lastmod: post.created_at })),
      ...usedCarEntries,
    ]),
  );
}
