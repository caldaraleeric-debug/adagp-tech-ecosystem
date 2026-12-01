import { loadJobs } from "./services/job-source.js";

const [dealers, sampleJobs] = await Promise.all([
  fetch("./data/dealers.json").then((response) => response.json()),
  fetch("./data/jobs.sample.json").then((response) => response.json())
]);

// Live connectors are deliberately not instantiated in the browser pilot.
const result = await loadJobs({ adapter: null, fallbackJobs: sampleJobs });
const dealerById = new Map(dealers.map((dealer) => [dealer.id, dealer]));
const jobsElement = document.querySelector("#jobs");
const searchElement = document.querySelector("#search");

document.querySelector("#notice").textContent = "Sample listings — no live job feed is connected or claimed.";

function renderMap() {
  const minLon = -75.75;
  const maxLon = -74.75;
  const minLat = 39.82;
  const maxLat = 40.18;
  const markers = dealers.map((dealer) => {
    const x = ((dealer.longitude - minLon) / (maxLon - minLon)) * 86 + 7;
    const y = (1 - (dealer.latitude - minLat) / (maxLat - minLat)) * 72 + 14;
    return `<a href="${dealer.careersUrl}" target="_blank" rel="noopener" aria-label="${dealer.name} careers"><span class="marker" style="left:${x}%;top:${y}%"></span><span class="marker-label" style="left:${x}%;top:${y}%">${dealer.name}</span></a>`;
  }).join("");
  document.querySelector("#map").innerHTML = `<div class="map-title">Greater Philadelphia sample area</div><div class="river"></div>${markers}<p class="map-note">Approximate locations for demonstration only</p>`;
}

function renderJobs(query = "") {
  const normalized = query.trim().toLowerCase();
  const visible = result.jobs.filter((job) => {
    const dealer = dealerById.get(job.dealerId);
    return [job.title, job.location, dealer?.name].join(" ").toLowerCase().includes(normalized);
  });

  jobsElement.innerHTML = visible.length ? visible.map((job) => {
    const dealer = dealerById.get(job.dealerId);
    return `<article class="job-card"><div><span class="sample-tag">Sample</span><span class="stage">${job.pathwayStage}</span></div><h3>${job.title}</h3><p class="dealer">${dealer.name} · ${job.location}</p><p>${job.summary}</p><a class="apply" href="${job.applyUrl}" target="_blank" rel="noopener">Check current roles on dealer site <span aria-hidden="true">↗</span></a></article>`;
  }).join("") : "<p class=\"empty\">No sample roles match that search.</p>";
}

searchElement.addEventListener("input", (event) => renderJobs(event.target.value));
renderMap();
renderJobs();

