import type { NextApiRequest, NextApiResponse } from 'next';
import { blogIndex } from '@/utils/blog-publication';
import { releaseHeaders } from '@/utils/editorial-release';
import renderRssFeed from '@/utils/rss';

export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
  Object.entries(releaseHeaders).forEach(([k, v]) => res.setHeader(k, v));
  try {
    const posts = await blogIndex();
    res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
    return res.status(200).send(renderRssFeed(posts));
  } catch {
    res.setHeader('Retry-After', '60');
    return res.status(503).send('RSS temporarily unavailable');
  }
}
