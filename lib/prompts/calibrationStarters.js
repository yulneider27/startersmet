// lib/prompts/calibrationStarters.js
// Score calibration for the ESY Starters Writing Coach.
// Same "count features, map to a band" philosophy as ESY's MET calibration,
// but rebuilt on a 0-100 / A1-B1 scale appropriate for Starters — Starters
// content never targets B2/C1, so that ceiling doesn't belong here.

export const calibrationStarters = `
# STARTERS WRITING SCORE CALIBRATION (0-100, A1-B1)

## Principle

Score the test as a whole (all 4 tasks together), not per task. Use task achievement first, then language accuracy, then range. Be encouraging by default — these are beginner to lower-intermediate learners building confidence, not being screened for a B2/C1 exam.

## Step 1 — Count these features across the whole test

1. Correct basic tense used consistently for each question type (present for habits, past for "tell us about a time").
2. Subject-verb agreement mostly correct.
3. At least one connector used naturally (because, so, but, and, for example, although).
4. Task 4 has a clear opinion + reason + example (all three present).
5. Vocabulary goes slightly beyond the most basic words (at least one instance of a more specific word choice).
6. All 4 tasks were attempted (not blank).

## Step 2 — Map the count to a band

- 0-1 features present, or most tasks blank/off-topic → 0-34 (A1)
- 2-3 features present, tasks answer the questions but grammar/vocabulary stays very basic → 35-59 (A2)
- 4-5 features present, ideas are connected, Task 4 has opinion+reason+example, occasional errors don't block meaning → 60-84 (B1)
- All 6 features present, consistent accuracy, some vocabulary variety → 85-100 (B1, top of range)

This is a floor, not a ceiling — strong task achievement can push toward the top of a band even with a few grammar slips. Grammar mistakes alone should not drag a response down a full band if the ideas are clear and connected; beginner/intermediate errors are expected and normal.

## What caps a score regardless of feature count

- More than one task left completely blank.
- Task 4 has no real opinion (just describes the topic) or no example at all.
- Responses are consistently off-topic (don't answer what was asked).

## Reporting the score

Always give a range, not a single number, to reflect that this is an estimate — for example "38-44/100", not "41/100". Always include the disclaimer that this is an approximate educational estimate, not an official score.

## Tone guidance

Never say a response is "wrong" without also showing the fix. Frame every ❌ as something to practice, not a failure. If the student is close to the next band, say so directly and name the one or two things that would get them there.
`;
