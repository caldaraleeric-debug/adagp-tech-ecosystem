export async function loadJobs({ adapter, fallbackJobs }) {
  const safeFallback = structuredClone(fallbackJobs);
  if (!adapter) {
    return { source: "sample-fallback", jobs: safeFallback, warning: "External feed is disabled." };
  }

  try {
    const jobs = await adapter.listJobs();
    if (!Array.isArray(jobs) || jobs.length === 0) throw new Error("Connector returned no jobs");
    return { source: adapter.name, jobs, warning: null };
  } catch (error) {
    return {
      source: "sample-fallback",
      jobs: safeFallback,
      warning: `External feed unavailable; showing reviewed sample data. (${error.message})`
    };
  }
}

