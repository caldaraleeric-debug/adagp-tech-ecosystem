import test from "node:test";
import assert from "node:assert/strict";
import { loadJobs } from "../src/services/job-source.js";

const fallbackJobs = [{ id: "sample-1", sample: true }];

test("uses reviewed fallback when connector is disabled", async () => {
  const result = await loadJobs({ adapter: null, fallbackJobs });
  assert.equal(result.source, "sample-fallback");
  assert.deepEqual(result.jobs, fallbackJobs);
  assert.notEqual(result.jobs, fallbackJobs);
});

test("uses reviewed fallback when connector fails", async () => {
  const adapter = { name: "broken", async listJobs() { throw new Error("offline"); } };
  const result = await loadJobs({ adapter, fallbackJobs });
  assert.equal(result.source, "sample-fallback");
  assert.match(result.warning, /offline/);
});

test("uses connector results only when non-empty", async () => {
  const live = [{ id: "live-1", sample: false }];
  const adapter = { name: "authorized-feed", async listJobs() { return live; } };
  const result = await loadJobs({ adapter, fallbackJobs });
  assert.equal(result.source, "authorized-feed");
  assert.deepEqual(result.jobs, live);
});

