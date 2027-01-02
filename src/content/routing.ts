// Which questionnaire a page leads to (SK / RU). Rule: back and joint pain -> pain questionnaire,
// never 6D. Third opinion -> the visitor picks the main complaint. English pages are unchanged:
// there is no English pain questionnaire yet.
import { findTopic, type TopicId } from './slugs';

const PAIN_TOPICS: TopicId[] = ['back-pain', 'pain-treatment', 'chiropractic', 'acupuncture'];

export const isPainTopic = (id: TopicId, lang: string) => PAIN_TOPICS.includes(id) && lang !== 'en';
export const isThirdOpinion = (id: TopicId, lang: string) => id === 'third-opinion' && lang !== 'en';

export function isPainPath(pathname: string): boolean {
  const topic = findTopic(pathname);
  return Boolean(topic && isPainTopic(topic.id, topic.lang));
}
