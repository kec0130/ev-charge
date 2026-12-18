// Server-side calls only. This Worker returns only approved content already past publish_at.
import type {PostSummary} from '@/types/blog';

type Text = {text:string; href?:string; bold?:boolean};
export type Block =
  | {kind:'paragraph'; items:Text[]}
  | {kind:'heading'; id:string; text:string}
  | {kind:'list'; rows:Text[][]}
  | {kind:'table'; rows:string[][]}
  | {kind:'image'; file:string; alt:string; caption:string; credit:string; creditUrl:string; licenseUrl:string; width:number; height:number};
export type ScheduledPost = PostSummary & {keywords:string;body:Block[];coverCredit:string;coverSource:string;coverLicense:string};
export const releaseHeaders = {'Cache-Control':'private, no-store','CDN-Cache-Control':'no-store','Vercel-CDN-Cache-Control':'no-store'};
const releaseOrigin = () => process.env.EVG_PUBLICATION_ORIGIN || 'https://evg-public-editorial.zerolane.workers.dev';
const slugValid = (s:unknown): s is string => typeof s==='string' && s.length<=100 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const fileValid = (s:unknown): s is string => typeof s==='string' && s.length<=90 && /^[a-z0-9]+(?:-[a-z0-9]+)*\.jpg$/.test(s);
type Summary = {slug:string;title:string;summary:string;keywords:string;minutes:number;publishAt:number};
const text = (s:unknown,limit:number): s is string => typeof s==='string' && s.trim().length>0 && s.length<=limit;
function link(s:unknown): s is string {
  if (!text(s,1500)) return false;
  if (/^\/blog\/[a-z0-9]+(?:-[a-z0-9]+)*\/?$/.test(s)) return true;
  try { const u=new URL(s); return u.protocol==='https:' && !u.username && !u.password; } catch {return false;}
}
function row(x:unknown): x is Summary {
  if (!x || typeof x!=='object') return false;
  const p=x as Summary;
  return slugValid(p.slug) && text(p.title,200) && text(p.summary,1000) && text(p.keywords,300) &&
    Number.isSafeInteger(p.minutes) && p.minutes>=1 && p.minutes<=90 &&
    Number.isSafeInteger(p.publishAt) && p.publishAt>0 && p.publishAt<=Math.floor(Date.now()/1000);
}
function rich(value:unknown): value is Text[] {
  return Array.isArray(value) && value.length>0 && value.length<=100 && value.every(t=>t && text(t.text,3000) &&
    (t.href===undefined || link(t.href)) && (t.bold===undefined || typeof t.bold==='boolean'));
}
function block(input:unknown): input is Block {
  if (!input || typeof input!=='object') return false;
  const b=input as Block;
  if (b.kind==='heading') return slugValid(b.id) && text(b.text,200);
  if (b.kind==='paragraph') return rich(b.items);
  if (b.kind==='list') return Array.isArray(b.rows) && b.rows.length<=40 && b.rows.every(rich);
  if (b.kind==='table') return Array.isArray(b.rows) && b.rows.length>=2 && b.rows.length<=30 &&
    b.rows.every(r=>Array.isArray(r) && r.length>=1 && r.length<=8 && r.every(t=>text(t,500)));
  if (b.kind==='image') return fileValid(b.file) && b.file!=='cover.jpg' && text(b.alt,500) && text(b.caption,600) &&
    text(b.credit,600) && link(b.creditUrl) && b.creditUrl.startsWith('https://') && link(b.licenseUrl) && b.licenseUrl.startsWith('https://') &&
    [b.width,b.height].every(v=>Number.isSafeInteger(v) && v>=1 && v<=6000);
  return false;
}
export function publicationMediaPath(slug:string,file:string) {return '/api/editorial-media/'+slug+'/'+file;}
function summary(p:Summary): PostSummary {
  return {slug:p.slug,title:p.title,description:p.summary,image_url:publicationMediaPath(p.slug,'cover.jpg'),
    created_at:new Date(p.publishAt*1000).toISOString(),readingMinutes:p.minutes};
}
export class ReleaseStoreUnavailable extends Error {
  constructor() {
    super('Editorial service unavailable');
    // Preserve the instanceof check when compiling Error subclasses to ES5.
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
async function read(path:string) {
  let response: Response;
  try {
    response=await fetch(releaseOrigin()+path,{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(4500)});
  } catch { throw new ReleaseStoreUnavailable(); }
  if (response.status===404) return;
  if (!response.ok) throw new ReleaseStoreUnavailable();
  return response;
}
async function readJSON(response:Response): Promise<unknown> {
  try { return await response.json(); } catch { throw new ReleaseStoreUnavailable(); }
}
export async function publishedList(legacy:PostSummary[], requireComplete=false): Promise<PostSummary[]> {
  let entries: unknown[];
  try {
    const response=await read('/v1/entries');
    if (!response) throw new ReleaseStoreUnavailable();
    const result=await readJSON(response);
    if (!result || typeof result!=='object' || !('entries' in result) ||
        !Array.isArray(result.entries) || !result.entries.every(row)) throw new ReleaseStoreUnavailable();
    entries=result.entries;
  } catch(error) {
    if (requireComplete) throw error;
    return legacy;
  }
  const seen=new Set(legacy.map(x=>x.slug));
  const newPosts:PostSummary[]=[];
  for (const p of entries) {
    if (!row(p) || seen.has(p.slug)) continue;
    seen.add(p.slug);
    newPosts.push(summary(p));
  }
  return [...legacy,...newPosts];
}
export function validateBody(body:unknown): body is Block[] {
  if (!Array.isArray(body) || body.length>150 || !body.every(block)) return false;
  const photos=body.flatMap(b=>b.kind==='image'?[b.file]:[]);
  const headings=body.flatMap(b=>b.kind==='heading'?[b.id]:[]);
  return photos.length>=3 && new Set(photos).size===photos.length && new Set(headings).size===headings.length;
}
export async function publishedPost(slug:unknown): Promise<ScheduledPost|undefined> {
  if (!slugValid(slug)) return;
  const response=await read('/v1/entries/'+slug);
  if (!response) return;
  const x=await readJSON(response);
  if (!row(x) || x.slug!==slug) throw new ReleaseStoreUnavailable();
  const {body,coverCredit,coverSource,coverLicense}=x as Summary & Record<string,unknown>;
  if (!validateBody(body) || !text(coverCredit,600) || !link(coverSource) || !coverSource.startsWith('https://') ||
      !link(coverLicense) || !coverLicense.startsWith('https://')) throw new ReleaseStoreUnavailable();
  return {...summary(x),keywords:x.keywords,body,coverCredit,coverSource,coverLicense};
}
export async function publishedMedia(slug:unknown,file:unknown) {
  if (!slugValid(slug) || !fileValid(file)) return;
  const r=await read('/v1/entries/'+slug+'/'+file);
  if (!r) return;
  if (r.headers.get('content-type')!=='image/jpeg') throw new ReleaseStoreUnavailable();
  return r;
}
