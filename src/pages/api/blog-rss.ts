import type {NextApiRequest,NextApiResponse} from 'next';
import {allPosts} from 'contentlayer/generated';
import {toPostSummary} from '@/types/blog';
import {publishedList,releaseHeaders} from '@/utils/editorial-release';
import renderRssFeed from '@/utils/rss';

export default async function handler(_req:NextApiRequest,res:NextApiResponse) {
  Object.entries(releaseHeaders).forEach(([k,v])=>res.setHeader(k,v));
  try {
    const posts=await publishedList(allPosts.map(toPostSummary),true);
    res.setHeader('Content-Type','application/rss+xml; charset=utf-8');
    return res.status(200).send(renderRssFeed(posts));
  } catch {
    res.setHeader('Retry-After','60');
    return res.status(503).send('RSS temporarily unavailable');
  }
}
