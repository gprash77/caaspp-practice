import { describe, expect, it } from 'vitest';
import { getQuestions } from '../lib/questions';
import { parseNumericExpression, scoreResponse } from '../lib/scoring';

describe('Independent grade 4 content regressions', () => {
  it('offers exactly one equivalent sum in Test 4 item 12', () => {
    const question = getQuestions(4, 'math', 'cat', 4)[11];
    const correctOptions = question.partAOptions!.filter(option => parseNumericExpression(option.text) === 6.5);
    expect(correctOptions.map(option => option.label)).toEqual(['B']);
  });

  it('keeps fractional shares of discrete objects whole across Tests 6–10', () => {
    for (const form of [6, 7, 8, 9, 10]) {
      const question = getQuestions(4, 'math', 'cat', form)[12];
      const total = Number(question.questionText.match(/contains (\d+)/)![1]);
      expect(total % 8).toBe(0);
      const key = question.correctAnswer as string[];
      const keyedValue = Number(question.partAOptions!.find(option => option.label === key[0])!.text);
      expect(keyedValue).toBe(total * 3 / 8);
      expect(Number.isInteger(keyedValue)).toBe(true);
    }
  });

  it('has one correct remainder interpretation, including exact division', () => {
    for (let form = 6; form <= 18; form++) {
      const question = getQuestions(4, 'math', 'cat', form)[5];
      const [, amount, divisor] = question.questionText.match(/^(\d+).*groups of (\d+)/)!;
      const remainder = Number(amount) % Number(divisor);
      const trueChoices = question.partBOptions!.filter(option => {
        const count = option.text.match(/^(\d+) remain/);
        return count ? Number(count[1]) === remainder : option.text === 'There is no remainder.' ? remainder === 0 : option.text.startsWith('One item remains') && remainder === 1;
      });
      expect(trueChoices.map(option => option.label)).toEqual([(question.correctAnswer as string[])[1]]);
    }
  });

  it('scores garden loads against independently totaled shared-table minimums', () => {
    const question = getQuestions(4, 'math', 'pt', 6)[4];
    const rows = question.dataTable!.rows;
    const morningMinimum = rows.reduce((sum, row) => sum + parseInt(String(row.values[1])), 0);
    const afternoonMinimum = rows.reduce((sum, row) => sum + parseInt(String(row.values[2])), 0);
    expect([morningMinimum, afternoonMinimum]).toEqual([34, 26]);
    // Exhaustively compare the scoring rule with the visible physical requirements.
    for (let a = 0; a <= 7; a++) for (let b = 0; b <= 10; b++)
      for (let c = 0; c <= 6; c++) for (let d = 0; d <= 9; d++) {
        const am = 6 * a + 4 * b, pm = 6 * c + 4 * d;
        const valid = am >= morningMinimum && am <= 36 && pm >= afternoonMinimum && pm <= 32 && a + c >= 4 && b + d >= 5;
        expect(scoreResponse(question, [a, b, c, d].map(String)).status === 'correct', `${a},${b},${c},${d}`).toBe(valid);
      }
    expect(scoreResponse(question, ['2', '3', '2', '2']).status).toBe('incorrect');
  });

  it('accepts all plans allowed by visible CAT rules, including counts above ten', () => {
    for (const form of [6, 7, 8, 9, 10]) {
      const question = getQuestions(4, 'math', 'cat', form)[29];
      const [low, high] = question.questionText.match(/from (\d+) through (\d+)/)!.slice(1).map(Number);
      for (let a = 0; a <= 16; a++) for (let b = 0; b <= 16; b++) {
        const valid = a >= 2 && b >= 2 && 3 * a + 2 * b >= low && 3 * a + 2 * b <= high;
        expect(scoreResponse(question, [String(a), String(b)]).status === 'correct', `Test ${form}: ${a},${b}`).toBe(valid);
      }
    }
  });
});

import { createManualScore, getManualRubric } from '../lib/manual-rubrics';
import { writingGenre } from '../lib/grade4-writing';
import { getAssessmentManifest } from '../lib/assessment-manifest';

describe('January form and scoring review', () => {
  it('matches writing tasks to rubrics and covers all three purposes at each level', () => {
    const genres = new Map<string, Set<string>>();
    for (let n = 1; n <= 20; n++) {
      const essay = getQuestions(4, 'ela', 'pt', n)[2];
      const genre = writingGenre(n), level = getAssessmentManifest(4, n)!.difficulty;
      const set = genres.get(level) ?? new Set<string>();
      set.add(genre);
      genres.set(level, set);
      const rubric = getManualRubric(4, n, essay.id)!;
      if (rubric.kind !== 'traits') throw Error('Missing essay traits');
      expect(rubric.traits.map(t => [t.min, t.max])).toEqual([[1, 4], [1, 4], [0, 2]]);
      expect(essay.rubric).toContain(rubric.traits[1].label);
      expect(essay.target).toBe({ Opinion: '7', Informational: '4', Narrative: '2' }[genre]);
      const reviewer = { scorerName: 'Reviewer', scorerRole: 'parent' as const, scoredAt: '2026-12-27' };
      expect(createManualScore(rubric, { ...reviewer, noScore: true }).record?.awardedPoints).toBe(0);
      for (let o = 0; o <= 4; o++) for (let e = 0; e <= 4; e++) for (let c = 0; c <= 2; c++) {
        const input = { ...reviewer, traits: { organizationPurpose: o, evidenceElaboration: e, conventions: c } };
        expect(createManualScore(rubric, input).record?.awardedPoints).toBe(o && e ? o + e + c : undefined);
      }
    }
    for (const level of ['easy', 'medium', 'hard']) expect(genres.get(level)?.size).toBe(3);
  });

  it('checks every option for uniqueness, matching rubric letters and incorrect alternatives', () => {
    for (let n = 1; n <= 20; n++) for (const subject of ['math', 'ela'] as const) {
      for (const q of getQuestions(4, subject, 'cat', n)) {
        for (const options of [q.options, q.partAOptions, q.partBOptions]) if (options) {
          expect(new Set(options.map(o => o.text.trim().toLowerCase())).size, String(q.id)).toBe(options.length);
        }
        if (q.type === 'multiple-choice') for (const o of q.options!) {
          expect(scoreResponse(q, o.label).status, String(q.id)).toBe(o.label === q.correctAnswer ? 'correct' : 'incorrect');
        }
        if (q.type === 'two-part') for (const a of q.partAOptions!) for (const b of q.partBOptions!) {
          const correct = q.correctAnswer[0] === a.label && q.correctAnswer[1] === b.label;
          expect(scoreResponse(q, [a.label, b.label]).status, String(q.id)).toBe(correct ? 'correct' : 'incorrect');
        }
        if (q.type === 'multi-select') {
          const key = q.correctAnswer as string[];
          expect(scoreResponse(q, [...key].reverse()).status, String(q.id)).toBe('correct');
          expect(scoreResponse(q, key.slice(1)).status, String(q.id)).toBe('incorrect');
        }
        if (q.options && /^1 point: Select [A-F]\b/.test(q.rubric)) {
          expect(q.rubric.match(/\b[A-F]\b/g)?.sort(), String(q.id)).toEqual([q.correctAnswer].flat().sort());
        }
      }
    }
  });

  it('checks the sixth term and the two clock readings independently', () => {
    for (let n = 6; n <= 18; n++) {
      const q = getQuestions(4, 'math', 'cat', n)[8];
      const [a,b] = q.questionText.match(/\d+/g)!.map(Number);
      expect(q.partBOptions!.find(o => o.label === q.correctAnswer[1])!.text).toBe(String(a + 5 * (b - a)));
      if (n < 11) continue;
      const time = getQuestions(4, 'math', 'pt', n)[2];
      const [hour, minute, load, travel] = time.questionText.match(/\d+/g)!.map(Number);
      const departure = hour * 60 + minute + load;
      const answers = [departure, departure + travel].map(t => (Math.floor(t / 60) % 12 || 12) + ':' + String(t % 60).padStart(2, '0'));
      expect(scoreResponse(time, answers).status).toBe('correct');
      expect(scoreResponse(time, [answers[0], answers[1] + ' AM']).status).toBe('incorrect');
    }
  });

  it('accepts equivalent quantities while respecting explicit format instructions', () => {
    const decimal = getQuestions(4, 'math', 'cat', 2)[13];
    expect(scoreResponse(decimal, '.37').status).toBe('correct');
    expect(scoreResponse(decimal, '37/100').status).toBe('incorrect');
    expect(scoreResponse(getQuestions(4, 'math', 'cat', 3)[10], '0.7').status).toBe('incorrect');
    const math = getQuestions(4, 'math', 'cat', 1);
    expect(scoreResponse(math[20], '11/4').status).toBe('correct');
    expect(scoreResponse(math[27], '6/100').status).toBe('incorrect');
    expect(scoreResponse(getQuestions(4, 'math', 'cat', 4)[30], ['8.5','1.5']).status).toBe('correct');
    expect(scoreResponse(getQuestions(4, 'math', 'cat', 2)[12], ['1 7/8','15/8']).status).toBe('incorrect');
  });
});

import { readFileSync } from "node:fs";
it("counts the rendered hundred squares and checks ray directions independently of the labels",()=>{
  const svg=(n:number,name:string)=>readFileSync("public/images/grade-4/test-"+n+"/math/"+name+".svg","utf8");
  const grids=svg(2,"decimal-grids").split("data-count=").slice(1);
  expect(grids.map(s=>s.match(/fill="#72b6ef"/g)?.length)).toEqual([45,50,32,29,70,70]);
  for(const g of grids)expect(g.match(/<rect /g)).toHaveLength(100);
  const angle=(x:number,y:number,u:number,v:number)=>Math.round(Math.atan2(y-v,u-x)*180/Math.PI);
  const coords=(path:string)=>path.match(/[\d.]+/g)!.map(Number);
  const [ax,ay,x,y,bx,by]=coords(svg(2,"angle-addition").match(/<path d="([^"]+)"/)![1]);
  expect([angle(x,y,ax,ay),angle(x,y,bx,by)]).toEqual([145,77]);
  for(const [svgText,expected] of [[svg(2,"angle-type"),112],[svg(3,"angle-125"),125]] as const){
    const [x,y,u,v]=coords(svgText.match(/M[\d.]+ [\d.]+\s*L[\d.]+ [\d.]+/g)!.at(-1)!);
    expect(angle(x,y,u,v)).toBe(expected);
  }
});
