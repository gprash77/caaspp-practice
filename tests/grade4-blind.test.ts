import { expect, it } from "vitest";
import responses from "./fixtures/grade4-blind.json";
import { getQuestions } from "../lib/questions";
import { getManualRubric, createManualScore } from "../lib/manual-rubrics";
import { scoreResponse, isManuallyScored } from "../lib/scoring";

const answers: Record<string, string | string[]> = responses;

it("replays the frozen student answers and checks every manual scoring scale", () => {
  const seen = new Set<string>();
  let manual = 0;
  for (const subject of ["math", "ela"] as const) {
    for (let form = 1; form <= 20; form++) {
      const items = [...getQuestions(4, subject, "cat", form), ...getQuestions(4, subject, "pt", form)];
      items.forEach((q, index) => {
        const id = subject[0] + form + "." + (index + 1);
        seen.add(id);
        let answer = answers[id];
        expect(answer?.length, id).toBeGreaterThan(0);
        // The reviewer recorded consecutive boundaries once, and a single selected line as text.
        if (id === "m1.35" && Array.isArray(answer)) {
          const times = answer;
          answer = times.slice(1).flatMap((end, i) => [times[i], end]);
        }
        if (id === "m3.25" && typeof answer === "string") answer = [answer];
        const result = scoreResponse(q, answer);
        if (!isManuallyScored(q)) {
          expect(result.earnedPoints, id).toBe(q.points);
          return;
        }
        manual++;
        expect(result.status).toBe("manual");
        const rubric = getManualRubric(4, form, q.id)!;
        expect(rubric.maxPoints, id).toBe(q.points);
        const reviewer = { scorerName:"Parent", scorerRole:"parent" as const, scoredAt:"2026-12-31" };
        if (rubric.kind === "traits") {
          for (let a=1; a<=4; a++) for (let b=1; b<=4; b++) for (let c=0; c<=2; c++) {
            const traits = {organizationPurpose:a, evidenceElaboration:b, conventions:c};
            expect(createManualScore(rubric, {...reviewer, traits}).record?.awardedPoints, id).toBe(a+b+c);
          }
          expect(createManualScore(rubric, {...reviewer, noScore:true}).record?.awardedPoints).toBe(0);
        } else {
          for (let points=0; points<=q.points; points++) {
            expect(createManualScore(rubric, {...reviewer, awardedPoints:points}).record?.awardedPoints, id).toBe(points);
          }
          expect(createManualScore(rubric, {...reviewer, awardedPoints:q.points+1}).record).toBeUndefined();
        }
      });
    }
  }
  expect(manual).toBe(61);
  expect(seen.size).toBe(1380);
  expect(Object.keys(answers)).toHaveLength(seen.size);
});

it("credits equivalent models, respects requested forms and checks both entries independently", () => {
  const score = (n:number, item:number, answer:string[]) =>
    scoreResponse(getQuestions(4,"math","cat",n)[item-1],answer).earnedPoints;
  expect(score(2,31,["1/4+3/4+2/4","6/4","miles"])).toBe(1);
  expect(score(2,31,["1/2+1/2+1/2","6/4","miles"])).toBe(0);
  expect(score(2,13,["30/16","1 14/16"])).toBe(1);
  expect(score(2,13,["1 7/8","15/8"])).toBe(0);
  expect(score(5,12,["5 + 4/4 + 1/4","14/4"])).toBe(1);
  expect(score(5,12,["6 1/4","14/4"])).toBe(0);
  expect(score(1,19,["9","1,602"])).toBe(2);
  expect(score(1,19,["9","16,02"])).toBe(0);
  expect(score(1,29,["1","2"])).toBe(0);
  expect(score(1,29,["1","3"])).toBe(1);
  const plan = getQuestions(4,"math","pt",5)[4];
  expect(scoreResponse(plan,["0","7","4","0"]).earnedPoints).toBe(0);
  expect(scoreResponse(plan,["1","5","2","3"]).earnedPoints).toBe(1);
  for (const [form, first, second] of [[19,"16","7"],[20,"3,000","1000"]] as const) {
    expect(score(form,20,[first,second])).toBe(2);
    expect(score(form,20,[first,""])).toBe(1);
    expect(score(form,20,["",second])).toBe(1);
    expect(score(form,20,["",""])).toBe(0);
  }
});
