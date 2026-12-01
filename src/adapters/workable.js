const requiredText = (value, name) => {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError(`Workable record is missing ${name}`);
  }
  return value.trim();
};

export function normalizeWorkableJobs(payload, dealer) {
  if (!payload || !Array.isArray(payload.jobs)) {
    throw new TypeError("Workable response must contain a jobs array");
  }

  return payload.jobs.map((job) => ({
    id: `workable-${requiredText(job.shortcode, "shortcode")}`,
    dealerId: dealer.id,
    title: requiredText(job.title, "title"),
    location: job.location?.location_str || dealer.city,
    type: job.employment_type || "See dealer site",
    pathwayStage: "Employment",
    summary: job.description || "See the dealer careers page for details.",
    applyUrl: requiredText(job.url, "url"),
    allowedApplyHost: dealer.allowedApplyHost,
    sample: false
  }));
}

export function createWorkableAdapter({ fetchImpl = fetch, endpoint, dealer }) {
  if (!endpoint) throw new TypeError("A Workable endpoint is required");

  return {
    name: "workable",
    async listJobs() {
      const response = await fetchImpl(endpoint, {
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error(`Workable request failed (${response.status})`);
      return normalizeWorkableJobs(await response.json(), dealer);
    }
  };
}

