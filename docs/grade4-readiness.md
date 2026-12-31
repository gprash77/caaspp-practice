# Grade 4 practice readiness

Reviewed December 31, 2026. The [blind review](grade4-blind-review.md) covers all 1,380 items and supersedes the earlier self-review below. See the [fresh official-source recheck](grade4-official-recheck.md) and the site’s `/alignment` parent reference for current source fingerprints, item links, known adaptations, and the Test 1 scoring correction.

## Available practice forms

All 20 grade 4 CAASPP-style forms have all four sections. Test 1 remains the corrected released-content public-practice baseline, with adapted controls and re-recorded audio. Tests 2–20 are original companion forms.

| Level | Tests | Forms |
| --- | --- | --- |
| Official baseline | 1 | 1 |
| Easy practice | 2, 3, 6, 7, 11, 12 | 6 |
| Medium practice | 4, 8, 13, 14, 15, 19 | 6 |
| Hard practice | 5, 9, 10, 16, 17, 18, 20 | 7 |

Every form matches corrected Test 1: 31 Math CAT items / 32 points; 5 Math PT items / 6 points; 30 ELA CAT items / 30 points; 3 ELA PT items / 13 points. That is 69 items and 81 raw points per form, 1,380 items in total. ELA PT presents its two research questions before a forward-only transition to its separate full-write question.

## January practice changes

Grade 4 opens by default. The homepage displays the writing purpose and relative workload. Tests 2–5 have longer reading and listening selections than Test 1. Tests 6–18 have shorter writing source packages and some recurring structures. Difficulty is an instructional estimate.

| Full write | Tests |
|---|---|
| Informational | 1, 4, 5, 6, 11, 13, 16, 19 |
| Narrative | 3, 7, 8, 9, 14, 17, 20 |
| Opinion | 2, 10, 12, 15, 18 |

Use the [official practice interface](https://www.caaspp-elpac.org/resources/preparation/practice-and-training-tests/) for the original controls. The released informational assignment is preserved. The Part 1 directions now count two research tasks. The scoring form now requires 1–4 for organization and development, 0–2 for conventions, or a separate NS decision. An adult must read the response. Previous Test 1 essay scores need review under the corrected rubric.

Companion changes include corrected option letters in rubrics, distinct sixth-term choices in Tests 7–9, a corrected capitalization distractor in Test 4, explicit serial-comma directions, and varying delivery masses, travel times and capacity claims in Tests 11–18. Decimal and fraction requests enforce the named format. Grade 4 fields accept common equivalent numeric and clock forms when appropriate.

Checks cover every stored key and rubric registration, individual choice scoring, alternative two-part combinations, missing multi-select responses, essay scoring ranges and distinct Star passages. Original items have no external answer key. Passing these checks cannot independently establish every interpretation of a passage, validate difficulty or predict a state score.

## Second answer review and two new forms

A separate [reference response suite](../tests/independent-answers.test.ts) checks 1,319 automatically scored CAASPP items and 408 STAR items. Methods include grade 4 released scoring references, parallel numerical solutions, answer choices, text evidence and shared rules for recurring templates. This was a self-review with access to the original keys. A reference response can catch scoring errors but cannot prove that every distractor is unambiguous. The other 61 items need adult rubric judgment.

Tests 6–18 repeat many structures. Each of 12 math questions (2, 8, 11, 12, 14, 15, 18, 19, 22, 23, 28 and 29) now uses a different set of numbers on each form. Shape classification, symmetry and other conceptual questions can still repeat. Use these for practice after a skill lesson. For a fresh check, use Test 2, then 4 or 19, then 5 or 20. Keep Test 1 for the closest released example.

Tests 19 and 20 introduce new stories, information sources, four listening recordings, evidence questions, and shared math tasks about theater income and mosaic costs. Compared with Test 1, the new forms have shorter sources and a different mix of math controls. They match the section sizes, points, CAT claim counts, and ELA paired-question positions. Their prompts are checked against earlier forms after removing numeric differences. Difficulty is estimated.

Corrected six math illustrations across Tests 2 and 3, clarified Test 4 lunch-line source matching and Tests 7–8 loading scenarios, and fixed question 29 in Tests 6–18 to score the actual stacked marks drawn on the line plot. Stored attempts from earlier versions stay separate.

## Earlier corrections

- Test 4 Math CAT 12 had three mathematically equivalent answer options for a single-answer sum. The two alternative correct options were replaced with incorrect distractors; an independent numeric-equivalence check now verifies uniqueness.
- Test 6 Math PT 5 allowed loads below the table's morning and afternoon delivery minimums. The prompt, constraints, exemplar, and alternative solution now require at least 34 L and 26 L respectively. A regression test exhaustively compares whole-can scoring against minimums independently totaled from the table.
- Tests 6–10 used fractional shares of discrete objects that could produce half an object. The generator now supplies quantities divisible by eight; that condition is checked for the added forms too.
- The generated division items now use one-digit divisors, consistent with their grade 4 standard. An exact-division case also exposed two equivalent remainder interpretations; the extra true distractor was replaced and independently checked.
- Generated quotient-estimate choices now use reasonable rounded values and compatible-number explanations rather than long decimal expansions.
- A hidden maximum count in the generated CAT planning constraint could reject a plan allowed by the visible rules. The hidden cap was removed and all bounded candidate plans are checked independently against visible conditions.
- Corrected Test 1 Math PT manual-response rubric registrations were missing for items 40103 and 40105. They are now registered for 2 and 1 points, preserving the official questions and golden fixture.

Changed forms have a new bank version so stored attempts cannot silently be rescored against changed content. Locked fixtures were updated only after the corrections and independent regression checks; fixture matching alone is not treated as proof of correctness.

## Content and stimulus review

The review compared section counts and point totals with corrected Test 1, inspected shared Math PT plans and answer calculations, examined presentation/transcript sufficiency and source-based task requirements, and added independent tests for ambiguities the previous locked fixtures could not detect.

Tests 11–18 contain original literary and informational texts, two complete presentations with generated local narration per form, and three-source writing packages with tables, requirements, competing evidence, and limitations. Fictional pilot results are practice evidence, not research findings about actual schools or towns. Every required number, control, stage, source statement, and selection count is provided to the student. No hidden visual or unavailable school resource is needed.

The companion forms share some templates and skills. The labels are intended practice levels, not calibrated test difficulty, and these fixed forms do not reproduce an actual computer-adaptive CAASPP session. Written reasoning and extended writing require parent or teacher rubric scoring; they are not silently treated as automatically correct.

## Verification and repeatable release gate

- `npm run eval:grade4`: all 20 forms pass; 1,380 runtime items checked against locked fixtures, corrected Test 1 section counts/points, scoring keys, required assets, and manual-rubric registrations.
- Test 1’s documented adaptations include typed/selected response controls and visible editing targets. Its listening warning remains: local narration follows exact official transcripts rather than copying the original session-scoped audio file.
- All 1,909 automated tests pass, including data, integrity, scoring, constraint, and content regressions.
- Production build and TypeScript checks pass.
- The complete 129-check Chromium browser suite passes: existing CAASPP flows, new forms and question screens, custom response controls, listening-media metadata loading, forward-only writing flow, persistence, navigation, version isolation, School Studies regression, all twelve complete STAR fixed attempts, all four adaptive routes, timer expiry and legacy-record isolation.
- Desktop and mobile STAR screenshots visually reviewed; no horizontal overflow in the mobile check. Screenshots and local QA files remain outside the commit.

For future forms: author and independently review answers and distractors; include complete stimuli and matching audio; register manual rubrics and segmented writing flow; compare counts, points, and fairness with corrected Test 1; lock only the reviewed content; run the combined eval, automated checks, build, and browser interactions before commit/push. Actual school assessments and psychometric equivalence are outside the claims of this practice site.

## STAR practice delivered separately

`/star` provides 408 original questions. Reading and Math each have two 34-question tests at each difficulty and two adaptive sessions. Adaptive practice 1 draws from Tests 1–3. Adaptive practice 2 draws from Tests 4–6. See the [STAR alignment review](star-alignment-review.md) for public sources, category coverage, content changes, and limits. Students choose one answer at a time, may change it before entering it, can pause/resume on the same browser, and review raw results with explanations and practice skill groups. Optional feedback after each answer supports teaching; independent mode withholds explanations until completion.

SFUSD's public assessment guidance and the school's November 13 announcement informed orientation. No private email text, family identifiers, or school reports are published. The revised bank follows five published Reading and four Math categories, with standalone reading texts, sentence completion, and supplied math tables/diagrams. A transparent three-level staircase changes practice difficulty after each answer. Optional per-question pacing is configurable home practice, not verified SFUSD timing. It does not use Renaissance's protected item bank or calibrated adaptive/scaled-score model, and does not predict percentiles, grade equivalents, or school proficiency levels. Practice category counts are explicitly distinguished from official domain scores. Real test settings vary by version and school configuration.
