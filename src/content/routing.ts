// Which first step a page leads to. Rule: back and joint pain -> pain questionnaire,
// never 6D (English: e-mail, there is no English pain questionnaire yet). Second and third
// opinion -> the visitor picks the main complaint.
import { findTopic, type TopicId } from './slugs';

const PAIN_TOPICS: TopicId[] = ['back-pain', 'pain-treatment', 'chiropractic', 'acupuncture'];

export const isPainTopic = (id: TopicId) => PAIN_TOPICS.includes(id);
export const isOpinionTopic = (id: TopicId) => id === 'third-opinion' || id === 'second-opinion';

export function isPainPath(pathname: string): boolean {
  const topic = findTopic(pathname);
  return Boolean(topic && isPainTopic(topic.id));
}
