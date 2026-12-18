// Read only the local production server. The RSS feed includes articles served
// by the scheduled reader, which a posts/*.mdx scan alone would miss.
import assert from 'node:assert/strict';
import { parse } from 'parse5';

const [from = '0001-01-01', to = '9999-12-31'] = process.argv.slice(2);
const port = Number(process.env.PORT ?? 3000);
assert(Number.isInteger(port) && port > 0 && port < 65536);
assert([from, to].every((date) => /^\d{4}-\d{2}-\d{2}$/.test(date)) && from <= to);
const local = 'http://127.0.0.1:' + port;
const seoulDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' });

async function get(path) {
  const res = await fetch(local + path, { redirect: 'error', signal: AbortSignal.timeout(20000) });
  assert.equal(res.status, 200, path + ' returned ' + res.status);
  assert(!/noindex/i.test(res.headers.get('x-robots-tag') || ''), path);
  return res.text();
}

function elements(root) {
  const result = [];
  function visit(node) {
    if (node.tagName) result.push(node);
    node.childNodes?.forEach(visit);
  }
  visit(root);
  return result;
}
const attr = (node, key) => node.attrs.find((a) => a.name === key)?.value;
const hasClass = (node, key) => attr(node, 'class')?.split(/\s+/).includes(key);
// React inserts comment nodes between adjacent text segments.
const text = (node) =>
  node.nodeName === '#text' ? node.value : (node.childNodes ?? []).map(text).join('');
function one(nodes, test, context) {
  const matches = nodes.filter(test);
  assert.equal(matches.length, 1, context + ' matched ' + matches.length);
  return matches[0];
}
function page(source, url) {
  const all = elements(parse(source));
  const canonical = one(all, (n) => attr(n, 'rel') === 'canonical', url + ' canonical');
  assert.equal(attr(canonical, 'href'), url);
  assert(
    !all.some((n) => attr(n, 'name') === 'robots' && /noindex/i.test(attr(n, 'content'))),
    url
  );
  const title = text(one(all, (n) => n.tagName === 'h1', url + ' h1')).trim();
  assert(title, url);
  return { all, title };
}

// The feed and sitemap are emitted by this project in a stable, line-oriented format.
const rss = await get('/rss.xml');
const feed = new Map();
for (const [, item] of rss.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
  const url = new URL(item.match(/<link>([^<]+)<\/link>/)[1]);
  assert(/^\/blog\/[a-z0-9-]+$/.test(url.pathname), url.href);
  assert(!feed.has(url.pathname), 'duplicate: ' + url.pathname);
  const date = new Date(item.match(/<pubDate>([^<]+)<\/pubDate>/)[1]);
  assert(date.getTime() <= Date.now(), 'future date: ' + url.pathname);
  feed.set(url.pathname, { url, date });
}
assert(feed.size, 'no RSS articles');
const site = feed.values().next().value.url.origin;
const sitemap = await get('/sitemap.xml');
const lastmod = new Map(
  [...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(
    ([, url, date]) => [url, date]
  )
);
const cards = new Map();
let pages = 0;
for (let path = '/blog'; path;) {
  assert(++pages <= feed.size, 'pagination loop');
  const { all } = page(await get(path), site + path);
  for (const card of all.filter((n) => hasClass(n, 'post-card'))) {
    const nodes = elements(card);
    const href = attr(
      one(nodes, (n) => n.tagName === 'a', path + ' card link'),
      'href'
    );
    assert(!cards.has(href), 'duplicate card: ' + href);
    cards.set(href, text(one(nodes, (n) => n.tagName === 'h2', href + ' card title')));
  }
  const next = all.find((n) => n.tagName === 'a' && attr(n, 'aria-label') === '다음 페이지');
  path = next && attr(next, 'href');
  if (next) assert.equal(path, '/blog?page=' + (pages + 1));
}
assert.deepEqual(new Set(cards.keys()), new Set(feed.keys()), 'RSS and archive differ');

const titles = new Set(),
  descriptions = new Set();
let articles = 0,
  withLinks = 0,
  withSources = 0;
for (const [path, { url, date }] of feed) {
  const day = seoulDate.format(date);
  if (day < from || day > to) continue;
  const { all, title } = page(await get(path), url.href);
  const meta = (key) =>
    attr(
      one(
        all,
        (n) => n.tagName === 'meta' && [attr(n, 'name'), attr(n, 'property')].includes(key),
        path + ' ' + key
      ),
      'content'
    );
  const description = meta('description');
  assert.equal(title, cards.get(path));
  assert(
    description && !titles.has(title) && !descriptions.has(description),
    path + ' duplicate or empty metadata'
  );
  titles.add(title);
  descriptions.add(description);
  assert.equal(meta('og:type'), 'article');
  assert.equal(meta('og:url'), url.href);
  assert.equal(meta('og:description'), description);
  const script = one(all, (n) => attr(n, 'type') === 'application/ld+json', path + ' JSON-LD');
  const graph = JSON.parse(text(script))['@graph'];
  const article = one(graph, (x) => x['@type'] === 'BlogPosting', path);
  const breadcrumb = one(graph, (x) => x['@type'] === 'BreadcrumbList', path);
  assert.equal(breadcrumb.itemListElement.at(-1).item, url.href);
  assert.equal(article.mainEntityOfPage, url.href);
  assert.equal(article.headline, title);
  assert.equal(article.description, description);
  assert.equal(article.image, meta('og:image'));
  assert.equal(article.author.name, '전기차G');
  assert.equal(Date.parse(article.datePublished), date.getTime());
  assert.equal(lastmod.get(url.href), article.dateModified ?? article.datePublished);
  assert.deepEqual(
    all.filter((n) => n.tagName === 'time').map((n) => attr(n, 'datetime')),
    [article.datePublished, article.dateModified].filter(Boolean),
    path + ' visible dates'
  );
  const body = elements(one(all, (n) => hasClass(n, 'mdx-prose'), path + ' body'));
  assert(
    !body.some((n) => n.tagName === 'p' && text(n).includes('**')),
    path + ' visible Markdown'
  );
  for (const img of body.filter((n) => n.tagName === 'img')) {
    assert(attr(img, 'alt')?.trim(), path + ' missing alt');
    assert(
      Number(attr(img, 'width')) > 0 && Number(attr(img, 'height')) > 0,
      path + ' missing size'
    );
  }
  const internal = new Set();
  let sources = false;
  for (const a of body.filter((n) => n.tagName === 'a' && attr(n, 'href'))) {
    const target = new URL(attr(a, 'href'), url);
    if (target.origin !== site) {
      if (target.protocol === 'https:') sources = true;
    } else if (target.pathname.startsWith('/blog/') && target.pathname !== path) {
      assert(feed.has(target.pathname), path + ' links to ' + target.pathname);
      internal.add(target.pathname);
    }
  }
  articles++;
  if (internal.size) withLinks++;
  if (sources) withSources++;
}
assert(articles, 'no articles for this date range');
console.log({ from, to, archive: cards.size, pages, articles, withLinks, withSources });
