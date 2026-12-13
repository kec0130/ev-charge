const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const photoPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*\.jpg$/;
const noStore = {'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex'};
const json = (status, value) => Response.json(value, { status, headers:noStore });
const notFound = () => json(404, {error:'not_found'});
const columns = 'slug, title, summary, keywords, minutes, publish_at AS publishAt';
const gate = 'approval = 1 AND publish_at <= ?';

export async function serve(request, env, now = Math.floor(Date.now()/1000)) {
  const u=new URL(request.url);
  if (!['GET','HEAD'].includes(request.method) || u.search) return notFound();
  try {
    if (u.pathname === '/v1/entries') {
      const {results} = await env.EDITORIAL.prepare('SELECT '+columns+' FROM publication WHERE '+gate+' ORDER BY publish_at DESC, slug ASC').bind(now).all();
      return json(200, {entries:results});
    }
    const [,slug,file] = /^\/v1\/entries\/([a-z0-9-]+)(?:\/([a-z0-9.-]+))?$/.exec(u.pathname) ?? [];
    if (!slug || slug.length > 100 || !slugPattern.test(slug)) return notFound();
    if (!file) {
      const row = await env.EDITORIAL.prepare('SELECT '+columns+', cover_credit AS coverCredit, cover_source AS coverSource, cover_license AS coverLicense, body FROM publication WHERE '+gate+' AND slug = ?').bind(now,slug).first();
      return row ? json(200,{...row, body:JSON.parse(row.body)}) : notFound();
    }
    if (file.length > 90 || !photoPattern.test(file)) return notFound();
    const asset = await env.EDITORIAL.prepare('SELECT m.object_key AS key FROM publication_media m JOIN publication p ON p.slug=m.slug WHERE p.approval = 1 AND p.publish_at <= ? AND m.slug = ? AND m.filename = ?').bind(now,slug,file).first();
    if (!asset) return notFound();
    const bytes = await env.EDITORIAL_ASSETS.get(asset.key,'stream');
    if (!bytes) return json(503,{error:'unavailable'});
    return new Response(request.method === 'HEAD' ? null : bytes,{headers:{...noStore,'Content-Type':'image/jpeg','Cache-Control':'public, max-age=86400, immutable'}});
  } catch (error) {
    console.warn(JSON.stringify({event:'editorial_read_failure',type:error instanceof Error ? error.name : 'unknown'}));
    return json(503,{error:'unavailable'});
  }
}

export default { fetch(request,env) { return serve(request,env); } };
