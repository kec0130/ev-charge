// No network writes: return sealed metadata and media descriptors to an authorized publisher.
// Editorial payload format: slug, slot ("YYYY-MM-DD/09|21"), title, summary, keywords,
// minutes, body (the strict ScheduledPostDetail block format), assets (file, source and license).
import {readFileSync,realpathSync} from 'node:fs';
import {basename} from 'node:path';
import {createHash} from 'node:crypto';
import {validateBody} from '../../src/utils/editorial-release.ts';
export function prepare(post, folder, now = Date.now()) {
  if(!post || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug) || post.slug.length>100) throw Error('slug invalid');
  const m=/^(\d{4}-\d{2}-\d{2})\/(09|21)$/.exec(post.slot);
  if(!m) throw Error('slot invalid');
  const [_,date,hour]=m;
  const stamp=Date.parse(date+'T'+hour+':00:00+09:00');
  const reconstructed=new Date(stamp+9*60*60*1000).toISOString().slice(0,13).replace('T','/');
  if(reconstructed!==post.slot || stamp-now<600000 || stamp-now>86400000) throw Error('slot must be a valid Seoul day and 10 min to 24 hours ahead');
  if (!validateBody(post.body) || !Array.isArray(post.assets)) throw Error('body or assets invalid');
  if(![post.title,post.summary,post.keywords].every(x=>typeof x==='string' && x.trim()) ||
    post.title.length>200 || post.summary.length>1000 || post.keywords.length>300 ||
    !Number.isSafeInteger(post.minutes) || post.minutes<1 || post.minutes>90) throw Error('metadata invalid');
  const root=realpathSync(folder);
  const files=post.assets.map(x=>{
    if(!x || !/^[a-z0-9]+(?:-[a-z0-9]+)*\.jpg$/.test(x.file) || x.file.length>90 || basename(x.file)!==x.file ||
      !x.source?.startsWith('https://') || !x.license?.startsWith('https://') || typeof x.credit!=='string' || !x.credit.trim()) throw Error('asset or rights invalid');
    const path=realpathSync(root+'/'+x.file);
    if(!path.startsWith(root+'/')) throw Error('asset outside folder');
    const data=readFileSync(path);
    if(data.length<4 || data[0]!==255 || data[1]!==216 || data.at(-2)!==255 || data.at(-1)!==217 || data.length>1024*1024) throw Error('JPEG invalid');
    const sha=createHash('sha256').update(data).digest('hex');
    return {...x,sha,bytes:data.length,key:'image/v1/'+sha,local:path};
  });
  const used=['cover.jpg',...post.body.filter(x=>x?.kind==='image').map(x=>x.file)];
  if(used.length<4 || used.length>9 || new Set(used).size!==used.length || files.length!==used.length ||
    new Set(files.map(x=>x.sha)).size!==files.length || !used.every(name=>files.some(x=>x.file===name))) throw Error('distinct cover and ≥3 body images required');
  const cover=files.find(x=>x.file==='cover.jpg');
  for(const asset of post.body.filter(x=>x.kind==='image')){
    const meta=files.find(x=>x.file===asset.file);
    if(meta.source!==asset.creditUrl || meta.license!==asset.licenseUrl || meta.credit!==asset.credit) throw Error('asset rights attribution mismatch');
  }
  const params = [post.slot,post.slug,stamp/1000,post.title,post.summary,post.keywords,post.minutes,cover.credit,cover.source,cover.license,JSON.stringify(post.body)];
  return {slot:post.slot,slug:post.slug,publishAt:stamp/1000, files, statements:[
    {sql:'INSERT INTO publication(slot, slug, publish_at, approval, title, summary, keywords, minutes, cover_credit, cover_source, cover_license, body) VALUES(?,?,?,1,?,?,?,?,?,?,?,?)',params},
    ...files.map(f=>({sql:'INSERT INTO publication_media(slug, filename, object_key) VALUES(?,?,?)',params:[post.slug,f.file,f.key]}))
  ]};
}
