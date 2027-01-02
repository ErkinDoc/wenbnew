// Generates static HTML for each public route so that search engines,
// Facebook/WhatsApp previews etc. see real content, titles and links.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, topicRoutes } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const { checkPageDates, readDates } = await import('./page-dates.mjs');

const routes = [
  { url: '/', lang: 'sk', file: 'index.html' },
  { url: '/ru', lang: 'ru', file: 'ru/index.html' },
  { url: '/en', lang: 'en', file: 'en/index.html' },
  { url: '/publications', lang: 'sk', file: 'publications/index.html' },
  { url: '/privacy', lang: 'sk', file: 'privacy/index.html' },
  ...topicRoutes,
  { url: '/404', lang: 'sk', file: '404.html' },
];

for (const r of routes) {
  const { html, head, htmlAttributes } = await render(r.url, r.lang);
  const out = template
    .replace(/<html[^>]*>/, `<html ${htmlAttributes || `lang="${r.lang}"`}>`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html)
    .replaceAll('hrefLang=', 'hreflang=');
  if (out.includes('<!--app-head-->') || out.includes('<!--app-html-->')) {
    throw new Error(`placeholders not replaced for ${r.url}`);
  }
  const target = path.join(dist, r.file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  // Legal page and 404: keep crawlable for links, but out of the index.
  const finalOut = r.url === '/privacy' || r.url === '/404'
    ? out.replace(/<meta name="robots" content="[^"]*"\s*\/?>/, '<meta name="robots" content="noindex, follow" />')
    : out;
  fs.writeFileSync(target, finalOut);
  console.log(`prerendered ${r.url} -> dist/${r.file} (${(out.length / 1024).toFixed(0)} kB)`);
}

// sitemap <lastmod> always comes from src/content/page-dates.json (single source of truth).
const dates = readDates();
const sitemapFile = path.join(dist, 'sitemap.xml');
const sitemap = fs.readFileSync(sitemapFile, 'utf8').replace(
  /(<loc>https:\/\/www\.drerkin\.eu([^<]*)<\/loc>\s*<lastmod>)[^<]*(<\/lastmod>)/g,
  (m, head, p, tail) => {
    const d = dates[p || '/'];
    if (!d) throw new Error(`sitemap URL without an entry in page-dates.json: ${p || '/'}`);
    return `${head}${d.modified}${tail}`;
  }
);
fs.writeFileSync(sitemapFile, sitemap);

const stale = await checkPageDates();
if (stale.length) {
  console.warn(`\n⚠ page-dates.json is out of date for: ${stale.join(', ')}\n  Run "npm run dates" and commit, so dateModified and sitemap <lastmod> stay accurate.\n`);
}

fs.rmSync(ssrDir, { recursive: true, force: true });
