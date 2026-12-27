import type { Question } from "./questions";

// Shuffle an evenly distributed set of answer positions once per form.
// Stable across reloads so saved responses always point to the same choice.
export function answerPositions(count: number, seed: number) {
  const positions = Array.from({ length: count }, (_, index) => index % 4);
  let state = seed;
  for (let i = count - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = Math.floor(state / 2 ** 32 * (i + 1));
    [positions[i], positions[j]] = [positions[j], positions[i]];
  }
  return positions;
}

// Rotating choices must also move any letters printed in the scoring guidance.
export function optionRubric(question: Question): Question {
  if (!question.options || !["multiple-choice", "multi-select"].includes(question.type)) return question;
  const labels = [question.correctAnswer].flat().join(" and ");
  return { ...question, rubric: "1 point: Select " + labels + " only." };
}
