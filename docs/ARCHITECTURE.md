# Architecture

This pilot is intentionally static and isolated.

```text
reviewed sample JSON ─┐
                     ├─ job source service ─ web UI ─ dealer-owned application page
Workable adapter ────┘       │
       (off by default)      └─ falls back to reviewed JSON on every adapter error
```

## Components

- `src/index.html`, `src/styles.css`, `src/app.js`: dependency-free browser interface.
- `src/data/`: reviewed sample dealers and listings.
- `src/adapters/workable.js`: maps a Workable-shaped response to the pilot schema. It does not contain credentials or run by default.
- `src/services/job-source.js`: common boundary that catches connector failures and uses reviewed local data.
- `scripts/build.mjs`: copies the approved static assets into `dist/`.
- `test/`: validates data, outbound domains, connector normalization, and fallback behavior.

## Production boundary

The repository has no code that writes to ADAGP systems, no applicant form, no database, and no deployment workflow. Any real integration needs separate authorization and an environment-specific design.

