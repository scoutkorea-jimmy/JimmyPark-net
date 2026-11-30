// Middleware blocklist, security headers, HEAD handling and fail-closed login.
// Isolated: no network, no live KV.
const { readFileSync } = require('node:fs');
const assert = require('node:assert/strict');
const load = file => import('data:text/javascript;base64,' + Buffer.from(readFileSync(file, 'utf8')).toString('base64'));
(async () => {
  const { onRequest } = await load('functions/_middleware.js');
  const call = (path, init, next) => {
    const request = new Request('https://jimmypark.net' + path, init);
    return onRequest({ request, next: next || (async () => new Response('page', { headers: { 'content-type': 'text/html' } })) });
  };
  for (const path of ['/.env', '/.env.example', '/scripts/deploy.sh', '/scripts', '/VERSION', '/CLAUDE.md', '/design/01-color.md', '/.checks/content.cjs', '/wrangler.toml', '/.impeccable/x']) {
    const res = await call(path, {}, () => { throw new Error('blocked path reached the handler: ' + path); });
    assert.equal(res.status, 404, path);
  }
  for (const path of ['/', '/insights', '/assets/site.css', '/environment', '/versions', '/designs']) assert.equal((await call(path)).status, 200, path);
  const page = await call('/');
  assert.equal(page.headers.get('X-Frame-Options'), 'SAMEORIGIN');
  assert.match(page.headers.get('Strict-Transport-Security'), /max-age=31536000/);
  assert.equal(page.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.match(page.headers.get('Content-Security-Policy'), /frame-ancestors 'self'/);
  assert.match(page.headers.get('Content-Security-Policy'), /script-src 'self' https:\/\/static\.cloudflareinsights\.com;/);
  assert.match(page.headers.get('Content-Security-Policy'), /default-src 'self'/);
  assert.equal(page.headers.get('Content-Security-Policy-Report-Only'), null);
  // `_headers` attaches a weaker CSP to static files; the page policy replaces it.
  const staticPage = await call('/work', {}, async () => new Response('p', { headers: { 'content-type': 'text/html', 'Content-Security-Policy': "frame-ancestors 'self'" } }));
  assert.match(staticPage.headers.get('Content-Security-Policy'), /script-src 'self' /);
  // KOTMA was retired: its old preview paths answer 410 without reaching the handler.
  for (const path of ['/kotma', '/kotma/', '/kotma/about/', '/kotma/_next/x.js']) {
    assert.equal((await call(path, {}, () => { throw new Error('retired path reached the handler: ' + path); })).status, 410, path);
  }
  const api = await call('/api/content', {}, async () => Response.json({}));
  assert.match(api.headers.get('Content-Security-Policy'), /default-src 'none'/);

  // Rate-limit sources: only CF-Connecting-IP counts, and an IPv6 /64 is one source.
  const { clientIp, sameSitePost } = await import('../functions/api/_lib.js');
  const ipOf = headers => clientIp(new Request('https://jimmypark.net/', { headers }));
  assert.equal(ipOf({ 'CF-Connecting-IP': '203.0.113.7', 'X-Forwarded-For': '1.1.1.1' }), '203.0.113.7');
  assert.equal(ipOf({ 'X-Forwarded-For': '1.1.1.1' }), 'unidentified');
  assert.equal(ipOf({ 'CF-Connecting-IP': '2001:db8:aa:bb:1::9' }), '2001:db8:aa:bb::/64');
  assert.equal(ipOf({ 'CF-Connecting-IP': '2001:0DB8:00aa:00bb:ffff:1:2:3' }), '2001:db8:aa:bb::/64');
  assert.equal(ipOf({ 'CF-Connecting-IP': '2001:db8::1' }), '2001:db8:0:0::/64');
  assert.equal(ipOf({ 'CF-Connecting-IP': '::1' }), '0:0:0:0::/64');
  // Overwrites keep the previous value for 90 days under history:<key>:<time>.
  const { keepPrevious } = await import('../functions/api/_lib.js');
  const kvStore = new Map([['content', '{"v":1}']]); const ttls = [];
  const memKv = { get: async key => kvStore.get(key) ?? null, put: async (key, value, opts) => { kvStore.set(key, value); ttls.push(opts?.expirationTtl); } };
  await keepPrevious({ JP_KV: memKv }, 'content');
  await keepPrevious({ JP_KV: memKv }, 'missing');
  const historyKeys = [...kvStore.keys()].filter(key => key.startsWith('history:'));
  assert.equal(historyKeys.length, 1);
  assert.match(historyKeys[0], /^history:content:\d{4}-\d{2}-\d{2}T/);
  assert.equal(kvStore.get(historyKeys[0]), '{"v":1}');
  assert.deepEqual(ttls, [90 * 86400]);
  // No route exposes history keys: the image endpoint only serves img:<id>.
  for (const file of ['functions/api/content.js', 'functions/api/_posts.js', 'functions/api/image.js']) {
    const src = readFileSync(file, 'utf8');
    assert.doesNotMatch(src, /['"`]history:/, file + ' must not read or delete history keys directly');
  }
  const post = origin => new Request('https://jimmypark.net/api/enquiry', { method: 'POST', headers: origin ? { Origin: origin } : {} });
  assert.equal(sameSitePost(post('https://jimmypark.net')), true);
  assert.equal(sameSitePost(post('https://evil.example')), false);
  assert.equal(sameSitePost(post(null)), false);
  const { onRequestPost: enquiry } = await import('../functions/api/enquiry.js');
  assert.equal((await enquiry({ request: post('https://evil.example'), env: { RESEND_API_KEY: 'x', JP_KV: {} } })).status, 403);
  // A cross-site POST to the saju counter reads the counts and writes nothing.
  const { onRequest: sajuVisit } = await import('../functions/api/saju-visit.js');
  const writes = [];
  const kv = { get: async () => null, put: async key => writes.push(key) };
  await sajuVisit({ request: new Request('https://jimmypark.net/api/saju-visit', { method: 'POST', headers: { Origin: 'https://evil.example' } }), env: { JP_KV: kv } });
  assert.equal(writes.length, 0);
  await sajuVisit({ request: new Request('https://jimmypark.net/api/saju-visit', { method: 'POST', headers: { Origin: 'https://jimmypark.net', 'CF-Connecting-IP': '203.0.113.7' } }), env: { JP_KV: kv } });
  assert.equal(writes.length, 3);
  assert.equal(page.headers.get('Cache-Control'), 'no-cache');
  assert.equal(await page.text(), 'page');
  // A stricter route policy is kept, and static assets keep their CORS default.
  const image = await call('/api/image?id=a', {}, async () => new Response('x', { headers: { 'Content-Security-Policy': "default-src 'none'", 'Access-Control-Allow-Origin': '*' } }));
  assert.equal(image.headers.get('Content-Security-Policy'), "default-src 'none'");
  assert.equal(image.headers.get('Content-Security-Policy-Report-Only'), null);
  assert.equal(image.headers.get('Access-Control-Allow-Origin'), null);
  const asset = await call('/assets/img/logo.svg', {}, async () => new Response('x', { headers: { 'Access-Control-Allow-Origin': '*' } }));
  assert.equal(asset.headers.get('Access-Control-Allow-Origin'), '*');
  // HEAD mirrors GET: same status and headers, empty body, handler sees GET.
  let seen = '';
  const head = await call('/insights/some-article', { method: 'HEAD' }, async request => { seen = request ? request.method : 'none'; return new Response('body', { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } }); });
  assert.equal(seen, 'GET'); assert.equal(head.status, 200); assert.equal(await head.text(), '');
  assert.equal(head.headers.get('content-type'), 'text/html; charset=utf-8'); assert.equal(head.headers.get('cache-control'), 'no-store');
  const missing = await call('/insights/none', { method: 'HEAD' }, async () => new Response('nf', { status: 404 }));
  assert.equal(missing.status, 404);
  assert.equal((await call('/quotly', { method: 'HEAD' }, () => { throw new Error('unexpected'); })).status, 302);

  // The login rate counter and session store are both authoritative on D1.
  const { fixture, signIn } = require('./admin-session-fixture.cjs');
  const { sql, env } = fixture();
  assert.equal((await signIn({}, null)).status, 503);
  assert.equal((await signIn({ TOTP_SECRET: env.TOTP_SECRET }, null)).status, 503);
  assert.equal((await signIn({ ...env, JP_TRAFFIC: {} }, null)).status, 503);
  const responses = await Promise.all(Array.from({ length: 11 }, () => signIn(env, null)));
  assert.equal(responses.filter(res => res.status === 401).length, 10);
  assert.equal(responses.filter(res => res.status === 429).length, 1);
  assert.equal(sql.prepare('SELECT attempts FROM admin_login_windows').get().attempts, 10);
  sql.exec('UPDATE admin_login_windows SET ends_at = unixepoch()');
  assert.equal((await signIn(env, null)).status, 401);
  assert.equal(sql.prepare('SELECT attempts FROM admin_login_windows').get().attempts, 1);
  console.log('PASS: blocklist, security headers, CSP split, HEAD parity and fail-closed login limiter.');
})().catch(error => { console.error(error); process.exit(1); });
