import test from "node:test";
import assert from "node:assert/strict";
import { stages, roadmapStats, planFor, validPlan } from "./roadmap.mjs";
import { score, criteria, samples } from "./model.mjs";
test("old ideas and drafts can start without prior roadmap data", () => {
  assert.equal(stages.length, 10);
  const r = roadmapStats({});
  assert.deepEqual(
    [r.current, r.points, r.done, r.count, r.passed],
    [0, 0, 0, 50, 0],
  );
  assert.equal(validPlan(undefined), true);
  assert.equal(roadmapStats(samples[0]).points, 32);
  assert.equal(validPlan(planFor(samples[0])), true);
});
test("checkpoints require evidence and all tasks. Progress never changes idea merit", () => {
  const idea = structuredClone(samples[1]);
  const merit = score(idea, criteria).overall;
  const plan = (idea.roadmap = planFor(idea));
  for (const stage of stages) {
    for (const t of stage.tasks) plan.tasks[t.id] = { done: true };
    plan.reviews[stage.key] = { status: "passed", note: " " };
  }
  assert.equal(roadmapStats(idea).points, 50);
  for (const review of Object.values(plan.reviews)) review.note = "Evidence";
  assert.equal(roadmapStats(idea).points, 100);
  plan.reviews.market.status = "revise";
  assert.equal(roadmapStats(idea).points, 95);
  plan.tasks["focus-0"].done = false;
  assert.equal(roadmapStats(idea).points, 89);
  assert.equal(score(idea, criteria).overall, merit);
  assert.equal(validPlan(plan), true);
});
test("custom tasks split stage credit and malformed restores are rejected", () => {
  const plan = planFor({});
  const extra = { stage: "focus", id: "u-ab", title: "Interview", tip: "" };
  plan.custom.push(extra);
  for (const t of stages[0].tasks.slice(0, 3))
    plan.tasks[t.id] = { done: true };
  assert.equal(roadmapStats({ roadmap: plan }).points, 2.5);
  assert.equal(validPlan(plan), true);
  plan.custom.push(extra);
  assert.equal(validPlan(plan), false);
  plan.custom.pop();
  plan.tasks["focus-0"].done = "untrusted";
  assert.equal(validPlan(plan), false);
  plan.tasks["focus-0"] = { title: "Changed" };
  assert.equal(validPlan(plan), false);
});
import { csvText } from "./roadmap.mjs";
test("CSV exports include text, quote separators and escape formula prefixes", () => {
  const file = csvText([
    ["Name", "Note"],
    ["Task, 1", "=hidden"],
  ]);
  assert.equal(file.trim(), '"Name","Note"\r\n"Task, 1","\'=hidden"');
});
