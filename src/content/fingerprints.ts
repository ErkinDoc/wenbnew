// What each prerendered topic page is made of. scripts/page-dates.mjs hashes this
// to detect real content changes and keep dateModified / sitemap <lastmod> honest.
import { TOPICS, TOPIC_SOURCES, TOPIC_UI } from './topics';
import { TOPIC_IDS, topicLangs, topicPath } from './slugs';

export function topicPageSources(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const id of TOPIC_IDS) {
    for (const lang of topicLangs(id)) {
      out[topicPath(id, lang)] = { content: TOPICS[id][lang], sources: TOPIC_SOURCES[id], ui: TOPIC_UI[lang] };
    }
  }
  return out;
}
