// GET /api/medium — latest Medium articles as JSON.
// Medium's RSS feed can't be read from the browser (CORS), so this function fetches it.
// Vercel's CDN caches the response for an hour, so Medium is hit at most ~once an hour.

const FEED_URL = 'https://medium.com/feed/@deshpandesiddhi13'; // ← your Medium username
const MAX_POSTS = 3;

const json = (status, body, cache) =>
  Response.json(body, {
    status,
    headers: { 'Cache-Control': cache ?? 'public, s-maxage=3600, stale-while-revalidate=86400' },
  });

const decode = (s = '') =>
  s
    .replace(/^<!\[CDATA\[|\]\]>$/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .trim();

const tag = (xml, name) => decode(xml.match(new RegExp(String.raw`<${name}[^>]*>([\s\S]*?)</${name}>`))?.[1]);

function parsePost(item) {
  const link = tag(item, 'link').split('?')[0];
  if (!/^https:\/\/([\w-]+\.)?medium\.com\//.test(link)) return null;

  const html = tag(item, 'content:encoded');
  const image = html.match(/<img[^>]+src="(https:\/\/[^"]+)"/)?.[1] ?? null;
  const text = html.replace(/<figure[\s\S]*?<\/figure>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const excerpt = decode(text).slice(0, 180).replace(/\s\S*$/, '') + (text.length > 180 ? '…' : '');

  return {
    title: tag(item, 'title'),
    link,
    published: new Date(tag(item, 'pubDate')).toISOString(),
    excerpt,
    image,
    tags: [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].map((m) => decode(m[1])).slice(0, 3),
  };
}

export async function GET() {
  try {
    const res = await fetch(FEED_URL, {
      headers: { 'User-Agent': 'Mozilla/5.0 (portfolio feed reader)' },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Medium responded ${res.status}`);
    const xml = await res.text();
    const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map((m) => parsePost(m[1]))
      .filter(Boolean)
      .slice(0, MAX_POSTS);
    return json(200, { posts });
  } catch (err) {
    console.error('[medium]', err.message);
    // Short cache on failure so it retries soon; the site simply hides the section.
    return json(200, { posts: [] }, 'public, s-maxage=300');
  }
}
