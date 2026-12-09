// Notifies IndexNow (Bing, Yandex, Seznam, Naver…) about URLs that changed in the live sitemap.
// Run by .github/workflows/indexnow.yml after each successful Vercel production deployment.
// State (url -> lastmod already submitted) is kept in .indexnow-state.json between runs.
import fs from 'node:fs';

const HOST = 'www.drerkin.eu';
const KEY = '8d3ffa1be7455b21adc2378af7725fcd'; // public/<KEY>.txt
const STATE_FILE = '.indexnow-state.json';

const res = await fetch(`https://${HOST}/sitemap.xml`, { headers: { 'cache-control': 'no-cache' } });
if (!res.ok) throw new Error(`sitemap: HTTP ${res.status}`);
const xml = await res.text();
const live = Object.fromEntries(
  [...xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1], m[2]])
);
if (!Object.keys(live).length) throw new Error('sitemap: no <loc>/<lastmod> pairs found');

const prev = fs.existsSync(STATE_FILE) ? JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')) : {};
const changed = Object.keys(live).filter((u) => prev[u] !== live[u]);

if (!changed.length) {
  console.log('IndexNow: no changed URLs');
} else {
  const r = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: changed }),
  });
  // 200 = accepted, 202 = accepted, key validation pending
  if (r.status !== 200 && r.status !== 202) throw new Error(`IndexNow: HTTP ${r.status} ${await r.text()}`);
  console.log(`IndexNow: HTTP ${r.status}, submitted ${changed.length} URL(s):\n${changed.join('\n')}`);
}
fs.writeFileSync(STATE_FILE, JSON.stringify(live, null, 2));
