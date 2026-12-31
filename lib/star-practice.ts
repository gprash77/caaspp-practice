import { secondReadingBank } from './star-reading-set2';
import { secondMathBank } from './star-math-set2';
import { readingBank } from './star-reading-bank';
import { mathBank } from './star-math-bank';
import { starDifficulties, type StarForm } from './star-types';
export type { StarForm, StarItem, StarSubject } from './star-types';
export const STAR_EDITION = 'grade4-two-sets';
const subjects = ['reading', 'math'] as const;
// The original IDs, order within each form and adaptive pool are part of saved attempts.
const sets = [
  { reading: readingBank, math: mathBank },
  { reading: secondReadingBank, math: secondMathBank },
];
export const starForms = sets.flatMap((banks, index) => subjects.flatMap(subject =>
  starDifficulties.map((difficulty, level) => {
    const number = 3 * index + level + 1;
    return { id: `${subject}-${number}`, subject, set: index + 1, title: `Test ${number}`, difficulty,
      items: banks[subject](level) } satisfies StarForm & { set: number };
  })
));
const routes = sets.flatMap((_, index) => subjects.map(subject => ({
  id: `${subject}-adaptive${index ? '-' + (index + 1) : ''}`, subject, set: index + 1,
  title: `Adaptive practice ${index + 1}`, difficulty: 'adaptive' as const
})));
export const starChoices = [...starForms, ...routes];
// Retain the original Hard tasks for sessions saved before the Set 2 review.
// New attempts use the revised items, including the Hard slots in Adaptive 2.
const earlierHardMath = secondMathBank(2, true);
export type StarSession = {
  set2Revision?: 2;
  formId: string; mode: 'learn' | 'check'; answers: number[]; draft: number | null;
  secondsPerItem: 0 | 120 | 180 | 240; remainingSeconds: number; deadline: number | null;
  timedOut: number[];
};
export function createStarSession(formId: string, mode: StarSession['mode'], secondsPerItem: StarSession['secondsPerItem'] = 0, now = Date.now()): StarSession {
  return { formId, mode, set2Revision: 2, answers: [], draft: null, secondsPerItem, remainingSeconds: secondsPerItem,
    deadline: secondsPerItem ? now + secondsPerItem * 1000 : null, timedOut: [] };
}
// A transparent practice staircase, NOT Renaissance's calibrated item-selection model.
// Each slot keeps its skill area; only its level changes. No stimulus repeats within a route.
export function starSessionItems(session: Pick<StarSession, 'formId' | 'answers' | 'set2Revision'>) {
  const fixed = starForms.find(form => form.id === session.formId);
  const questions = (form: StarForm) => form.id === 'math-6' && !session.set2Revision ? earlierHardMath : form.items;
  if (fixed) return questions(fixed);
  const route = routes.find(choice => choice.id === session.formId);
  if (!route) throw new Error('Unknown STAR practice route');
  const forms = starForms.filter(form => form.subject === route.subject && form.set === route.set);
  if (forms.length !== 3) throw new Error('Unknown STAR practice subject');
  let level = 1;
  return Array.from({ length: 34 }, (_, index) => {
    const item = questions(forms[level])[index];
    if (index < session.answers.length) level = Math.max(0, Math.min(2, level + (session.answers[index] === item.answer ? 1 : -1)));
    return item;
  });
}
export function remainingStarSeconds(session: StarSession, now = Date.now()) {
  return session.deadline === null ? session.remainingSeconds : Math.min(session.secondsPerItem, Math.max(0, Math.ceil((session.deadline - now) / 1000)));
}
export function pauseStarSession(session: StarSession, now = Date.now()): StarSession {
  return { ...session, remainingSeconds: remainingStarSeconds(session, now), deadline: null };
}
export function resumeStarSession(session: StarSession, now = Date.now()): StarSession {
  return session.secondsPerItem && session.deadline === null && session.answers.length < 34
    ? { ...session, deadline: now + session.remainingSeconds * 1000 } : session;
}
export function answerStarSession(session: StarSession, expired = false, now = Date.now()): StarSession {
  if (session.answers.length >= 34 || (!expired && session.draft === null)) return session;
  const answers = [...session.answers, session.draft ?? -1];
  return { ...session, answers, draft: null, remainingSeconds: session.secondsPerItem,
    deadline: session.secondsPerItem && answers.length < 34 && session.mode === 'check' ? now + session.secondsPerItem * 1000 : null,
    timedOut: expired ? [...session.timedOut, answers.length - 1] : session.timedOut };
}
export function isStarSession(value: unknown): value is StarSession {
  if (!value || typeof value !== 'object') return false;
  const c = value as StarSession;
  if (c.set2Revision !== undefined && c.set2Revision !== 2) return false;
  if (!starChoices.some(form => form.id === c.formId) || !['learn', 'check'].includes(c.mode) || !Array.isArray(c.answers) || c.answers.length > 34) return false;
  return c.answers.every(answer => Number.isInteger(answer) && answer >= -1 && answer < 4)
    && (c.draft === null || Number.isInteger(c.draft) && c.draft >= 0 && c.draft < 4)
    && [0, 120, 180, 240].includes(c.secondsPerItem)
    && Number.isFinite(c.remainingSeconds) && c.remainingSeconds >= 0 && c.remainingSeconds <= c.secondsPerItem
    && (c.deadline === null || Number.isFinite(c.deadline) && c.deadline > 0)
    && Array.isArray(c.timedOut) && new Set(c.timedOut).size === c.timedOut.length
    && c.timedOut.every(i => Number.isInteger(i) && i >= 0 && i < c.answers.length)
    && c.answers.every((answer, i) => answer !== -1 || c.timedOut.includes(i));
}
export function summarizeStar(session: StarSession) {
  const items = starSessionItems(session);
  const domains: Record<string, { correct: number; answered: number; total: number }> = {};
  const levels: Record<string, { correct: number; total: number }> = {};
  let correct = 0;
  items.forEach((question, index) => {
    const domain = domains[question.domain] ??= { correct: 0, answered: 0, total: 0 };
    domain.total++;
    if (index < session.answers.length) {
      domain.answered++;
      const level = levels[question.difficulty] ??= { correct: 0, total: 0 }; level.total++;
      if (session.answers[index] === question.answer) { correct++; domain.correct++; level.correct++; }
    }
  });
  return { correct, answered: session.answers.length, total: items.length, domains, levels };
}
