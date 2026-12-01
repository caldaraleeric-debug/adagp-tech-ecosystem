# ADAGP Tech Ecosystem — Career Network pilot

This repository is a **standalone proof of concept**, not a production ADAGP service. It connects the first confirmed ADAGP Tech Ecosystem components to a possible employment step without changing `adagp.com`, the member portal, or any other ADAGP system.

## The pathway

**Awareness → Education → Engagement → Opportunity → Employment → Career Development**

Confirmed components:

- [Become a Tech](https://adagp.com/association/become-a-tech/) — career awareness and training-school connections.
- [Tech Comp](https://adagp.com/events-initiatives/tech-comp/) — student engagement, competition, recognition, and industry connections.

Proposed, not approved: school partnerships, scholarships, dealer connections, apprenticeships, employment, continuing education, outcome measurement, and this Career Network pilot.

## What the pilot demonstrates

- A searchable job listing with a small regional dealership map.
- Sample dealership and job data clearly marked as examples.
- Applications always leave this pilot and go to the dealer's own careers page.
- A Workable adapter isolated behind a common interface and disabled by default.
- A safe local-data fallback when an external feed is disabled, unavailable, or invalid.
- Automated checks for data shape, allowed application links, fallback behavior, and a buildable static site.

## Run it locally

Requires Node.js 20 or newer; there are no third-party runtime dependencies.

```bash
npm ci
npm run validate
npm start
```

Then open `http://localhost:4173`.

## Repository workflow

Changes should use short-lived branches (`feat/...`, `fix/...`, `docs/...`) and Conventional Commit-style messages. Open a pull request to `main` and let the `validate` workflow pass before merging. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Important limits

No live Workable or dealership feed has been proven. The visible listings are sample records, not a claim that a job is currently open. The pilot stores no applicant data and includes no application form. See [docs/LIMITS_AND_NEXT_STEPS.md](docs/LIMITS_AND_NEXT_STEPS.md) before any expansion.

