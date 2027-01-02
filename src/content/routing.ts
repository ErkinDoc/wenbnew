// Which questionnaire a page leads to (SK / RU). Rule: back and joint pain -> pain questionnaire,
// never 6D. Second and third opinion -> the visitor picks the main complaint. There is no English pain
// questionnaire yet, so the English pain page offers e-mail and phone instead of 6D.
import { findTopic, type TopicId } from './slugs';

const PAIN_TOPICS: TopicId[] = ['back-pain', 'pain-treatment', 'chiropractic', 'acupuncture'];

export const isPainTopic = (id: TopicId, lang: string) => PAIN_TOPICS.includes(id) && lang !== 'en';
export const isComplaintChoice = (id: TopicId, lang: string) =>
  (id === 'third-opinion' || id === 'second-opinion') && lang !== 'en';

export function isPainPath(pathname: string): boolean {
  const topic = findTopic(pathname);
  return Boolean(topic && isPainTopic(topic.id, topic.lang));
}
