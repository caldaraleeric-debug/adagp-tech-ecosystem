import test from "node:test";
import assert from "node:assert/strict";
import { createWorkableAdapter, normalizeWorkableJobs } from "../src/adapters/workable.js";

const dealer = { id:"dealer-1", city:"Philadelphia, PA", allowedApplyHost:"careers.dealer.example" };

test("normalizes a Workable-shaped response", () => {
  const jobs = normalizeWorkableJobs({ jobs:[{ shortcode:"ABC", title:"Technician", url:"https://careers.dealer.example/jobs/ABC", location:{ location_str:"Philadelphia, PA" } }] }, dealer);
  assert.equal(jobs[0].id, "workable-ABC");
  assert.equal(jobs[0].dealerId, dealer.id);
  assert.equal(jobs[0].sample, false);
});

test("adapter rejects unsuccessful responses", async () => {
  const adapter = createWorkableAdapter({ dealer, endpoint:"https://example.invalid", fetchImpl:async () => ({ ok:false, status:503 }) });
  await assert.rejects(adapter.listJobs(), /503/);
});

