import test from "node:test";
import assert from "node:assert/strict";
import { criteria, score, samples, rank, stats, sum } from "./model.mjs";
const testIdea = (rating, level) => ({
  answers: Object.fromEntries(criteria.map((m) => [m.id, [rating, level]])),
});
test("default points and sample rankings", () => {
  assert.equal(sum(criteria.map((m) => m.weight)), 100);
  const ranked = rank(samples, criteria);
  assert.equal(ranked[0].name, "FlowPilot");
  assert.ok(ranked.every((i) => i.complete && i.scores.length === 6));
  assert.equal(ranked[0].overall, 86.85);
});
test("calibration, bounds and coverage", () => {
  for (const [rating, evidence, expected] of [
    [0, 3, 0],
    [10, 3, 100],
    [8, 1, 69.5],
    [2, 2, 24.5],
    [10, 0, 70],
    [5, 0, 50],
  ]) {
    const s = score(testIdea(rating, evidence), criteria);
    assert.equal(s.overall, expected);
    assert.equal(s.raw, rating * 10);
    assert.equal(s.tested, evidence >= 2 ? 100 : 0);
  }
});
test("new and disabled attributes, missing scores, normalized weights", () => {
  const m = { id: "x", weight: 100, cat: 0 };
  const idea = testIdea(10, 3);
  assert.equal(score(idea, [...criteria, m]).overall, null);
  assert.equal(score(idea, [...criteria, { ...m, weight: 0 }]).overall, 100);
  idea.answers.x = [0, 3];
  const s = score(idea, [...criteria, m]);
  assert.equal(s.overall, 50);
  assert.equal(s.scores[0], 2400 / 124);
  assert.equal(s.scores[1], 100);
});
test("ties and drafts", () => {
  const result = rank(
    [testIdea(6, 3), { answers: {} }, testIdea(6, 3), testIdea(0, 3)],
    criteria,
  );
  assert.deepEqual(
    result.map((r) => r.rank),
    [1, 1, 3, null],
  );
});
test("population statistics", () => {
  assert.deepEqual(stats([1, 3, 1, 3]), {
    average: 2,
    median: 2,
    sd: 1,
    range: 2,
  });
  assert.equal(stats([3, 4, 0]).median, 3);
});
import { scenario } from "./model.mjs";
test("sensitivity model respects both extremes and baseline", () => {
  const i = score(samples[0], criteria);
  assert.equal(scenario(i, 1, 100), i.scores[1]);
  assert.ok(Math.abs(scenario(i, 1, 16) - i.overall) < 1e-8);
  assert.ok(
    Math.abs(scenario(i, 1, 0) - (i.overall - 0.16 * i.scores[1]) / 0.84) <
      1e-8,
  );
});
