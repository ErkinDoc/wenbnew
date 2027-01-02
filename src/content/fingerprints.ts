// What each prerendered topic page is made of. scripts/page-dates.mjs hashes this
// to detect real content changes and keep dateModified / sitemap <lastmod> honest.
import { TOPICS, TOPIC_SOURCES, TOPIC_UI } from './topics';
import { TOPIC_IDS, topicLangs, topicPath } from './slugs';
import { ABOUT_PHOTOS } from './aboutPhotos';
import { PAIN_CTA, PAIN_CONTACT_EN, COMPLAINT_CHOICE } from './complaints';
import { isPainTopic, isComplaintChoice } from './routing';
import { FATIGUE, FATIGUE_FORM_URL, FATIGUE_LANGS } from './fatigue';

export function topicPageSources(): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const id of TOPIC_IDS) {
    for (const lang of topicLangs(id)) {
      out[topicPath(id, lang)] = { content: TOPICS[id][lang], sources: TOPIC_SOURCES[id], ui: TOPIC_UI[lang], ...(id === 'about' ? { photos: ABOUT_PHOTOS } : {}),
        ...(lang !== 'en' && isPainTopic(id, lang) ? { cta: PAIN_CTA[lang] } : {}),
        ...(id === 'back-pain' && lang === 'en' ? { cta: PAIN_CONTACT_EN } : {}),
        ...(lang !== 'en' && isComplaintChoice(id, lang) ? { cta: COMPLAINT_CHOICE[lang] } : {}) };
    }
  }
  // SK and RU fatigue pages are the questionnaire landing (src/pages/FatigueLanding.tsx).
  for (const lang of FATIGUE_LANGS) {
    out[topicPath('fatigue', lang)] = {
      landing: FATIGUE[lang],
      form: FATIGUE_FORM_URL[lang],
      sources: TOPIC_SOURCES.fatigue,
      ui: TOPIC_UI[lang],
    };
  }
  return out;
}
