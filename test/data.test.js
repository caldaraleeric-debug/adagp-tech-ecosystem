import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const readJson = async (path) => JSON.parse(await readFile(path, "utf8"));
const dealers = await readJson("src/data/dealers.json");
const jobs = await readJson("src/data/jobs.sample.json");

test("sample data references known dealers", () => {
  const ids = new Set(dealers.map((dealer) => dealer.id));
  assert.ok(dealers.length >= 3);
  assert.ok(jobs.length >= 3);
  for (const job of jobs) assert.ok(ids.has(job.dealerId), `Unknown dealer ${job.dealerId}`);
});

test("application links are HTTPS and dealer-direct", () => {
  for (const job of jobs) {
    const url = new URL(job.applyUrl);
    assert.equal(url.protocol, "https:");
    assert.ok(url.hostname === job.allowedApplyHost || url.hostname.endsWith(`.${job.allowedApplyHost}`));
    assert.equal(job.sample, true);
  }
});

