import type {NextApiRequest,NextApiResponse} from 'next';
import {publishedMedia,releaseHeaders} from '@/utils/editorial-release';

export default async function handler(req:NextApiRequest,res:NextApiResponse) {
  Object.entries(releaseHeaders).forEach(([key,value])=>res.setHeader(key,value));
  if (req.method!=='GET' && req.method!=='HEAD') return res.status(405).end();
  try {
    const image=await publishedMedia(req.query.slug,req.query.asset);
    if (!image) return res.status(404).end();
    const data=req.method==='HEAD' ? null : Buffer.from(await image.arrayBuffer());
    res.setHeader('Content-Type','image/jpeg');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Cache-Control','public,max-age=86400,immutable');
    res.removeHeader('CDN-Cache-Control');
    res.removeHeader('Vercel-CDN-Cache-Control');
    return data ? res.status(200).send(data) : res.status(200).end();
  } catch {
    res.setHeader('Retry-After','60');
    return res.status(503).end();
  }
}
