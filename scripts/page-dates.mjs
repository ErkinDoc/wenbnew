// Keeps src/content/page-dates.json honest: one entry per URL in the sitemap with
// a content fingerprint, the publish date and the date of the last real content change.
//
//   npm run dates          -> after editing page content: refreshes changed entries (modified = today)
//   (prerender, at build)  -> checkPageDates() only warns when the file is out of date
//
// The dates feed schema.org datePublished/dateModified, article:modified_time and sitemap <lastmod>,
// which IndexNow (.github/workflows/indexnow.yml) uses to notify search engines of changed URLs.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATES_FILE = path.join(root, 'src/content/page-dates.json');

// Pages whose content lives in files (not in topics.ts).
const FILE_PAGES = {
  '/': ['src/i18n/locales/sk.json'],
  '/ru': ['src/i18n/locales/ru.json'],
  '/en': ['src/i18n/locales/en.json'],
  '/publications': ['src/pages/Publications.tsx'],
  '/kniha': ['public/kniha/index.html'],
  '/kniha/pan-doktor-vy-nie-ste-odtialto': ['public/kniha/pan-doktor-vy-nie-ste-odtialto/index.html'],
  '/kam-mizne-energia': ['public/kam-mizne-energia/index.html'],
};

const sha = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

/** Today's date in Slovakia, YYYY-MM-DD. */
export const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bratislava' }).format(new Date());

async function topicSources() {
  const { build } = await import('esbuild');
  const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'page-dates-')), 'fingerprints.mjs');
  await build({
    entryPoints: [path.join(root, 'src/content/fingerprints.ts')],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile: out,
    logLevel: 'error',
  });
  const { topicPageSources } = await import(pathToFileURL(out).href);
  return topicPageSources();
}

/** { url: fingerprint } for every page in the sitemap. */
export async function computeFingerprints() {
  const prints = {};
  for (const [url, src] of Object.entries(await topicSources())) prints[url] = sha(JSON.stringify(src));
  for (const [url, files] of Object.entries(FILE_PAGES)) {
    prints[url] = sha(files.map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n'));
  }
  return prints;
}

export const readDates = () => JSON.parse(fs.readFileSync(DATES_FILE, 'utf8'));

/** URLs whose content changed (or that are new/removed) since page-dates.json was last updated. */
export async function checkPageDates() {
  const prints = await computeFingerprints();
  const dates = readDates();
  const stale = Object.keys(prints).filter((u) => dates[u]?.hash !== prints[u]);
  const removed = Object.keys(dates).filter((u) => !(u in prints));
  return [...stale, ...removed];
}

async function update() {
  const prints = await computeFingerprints();
  const dates = fs.existsSync(DATES_FILE) ? readDates() : {};
  const day = today();
  const next = {};
  const changed = [];
  for (const url of Object.keys(prints)) {
    const old = dates[url];
    if (old && old.hash === prints[url]) {
      next[url] = old;
    } else {
      next[url] = { published: old?.published ?? day, modified: day, hash: prints[url] };
      changed.push(url);
    }
  }
  fs.writeFileSync(DATES_FILE, JSON.stringify(next, null, 2) + '\n');
  console.log(changed.length ? `page-dates: updated ${changed.join(', ')}` : 'page-dates: nothing changed');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await update();
}
