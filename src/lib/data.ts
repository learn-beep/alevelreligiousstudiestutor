import questions from '../data/questions.json';
import papers from '../data/papers.json';
import topics from '../data/topics.json';

export type Q = (typeof questions)[number];
export type Paper = (typeof papers)[number];
export type Topic = (typeof topics)[number];

/** Every question as printed. */
export const everyQuestion: Q[] = questions as Q[];
/** Questions for topic pages, practice and counts. */
export const allQuestions: Q[] = everyQuestion.filter((q) => !q.dupOf);
export const allPapers: Paper[] = papers as Paper[];
export const allTopics: Topic[] = topics as Topic[];

export const byId = new Map(everyQuestion.map((q) => [q.id, q]));
export const topicByslug = new Map(allTopics.map((t) => [t.slug, t]));

export function questionsForTopic(slug: string): Q[] {
  return allQuestions.filter((q) => q.topics.includes(slug)).sort((a, b) => b.year - a.year || a.level.localeCompare(b.level) || a.paper.localeCompare(b.paper) || a.number - b.number);
}

export const OCR_MATERIALS = 'https://www.ocr.org.uk/qualifications/as-and-a-level/religious-studies-h173-h573-from-2016/assessment/';
export const FIRST_SERIES = 'June 2018';

/** Where a topic sits: component name, badge label, badge colour, motif and where it is examined. */
const SHAPE = (n: string) => `A level H573/${n}: four 40-mark essays, answer three (2 hours). AS H173/${n}: three 30-mark essays, answer two (1 hour 15)`;
export const GROUPS: [string, string, number, string, string][] = [
  ['Philosophy of religion', 'Philosophy', 1, 'book', SHAPE('01')],
  ['Religion and ethics', 'Ethics', 2, 'scales', SHAPE('02')],
  ['Developments in Christian thought', 'Christian thought', 3, 'people', SHAPE('03')],
  ['Developments in Islamic thought', 'Islamic thought', 4, 'globe', SHAPE('04')],
  ['Developments in Jewish thought', 'Jewish thought', 4, 'book', SHAPE('05')],
  ['Developments in Buddhist thought', 'Buddhist thought', 4, 'globe', SHAPE('06')],
  ['Developments in Hindu thought', 'Hindu thought', 4, 'people', SHAPE('07')],
];
export function groupInfo(group: string) {
  const g = GROUPS.find((x) => x[0] === group) || GROUPS[0];
  return { group: g[0], short: g[1], badge: g[2], motif: g[3], where: g[4], area: g[0] };
}
/** The three essay styles OCR sets, with the address of each type page. */
export const STYLES: [string, string, string][] = [
  ['statement', 'Statement to discuss', 'A quoted view followed by "Discuss"'],
  ['direct', 'Direct question', '"Assess…", "Evaluate…", "To what extent…", "Critically discuss…"'],
  ['comparison', 'Comparison', 'Two thinkers, ideas or approaches set against each other'],
];

/** The question sentence of a question (the scenario, where there is one, is left out). */
export function essayTitle(q: { title?: string; text?: string }): string {
  return (q.title || q.text || '').replace(/\s+/g, ' ').trim();
}
/** "A-level Philosophy of religion" / "AS Religion and ethics". */
export function paperLabel(q: { level: string; paper: string }): string {
  return `${q.level === 'AS' ? 'AS' : 'A-level'} ${q.paper.replace('Developments in ', '')}`;
}
