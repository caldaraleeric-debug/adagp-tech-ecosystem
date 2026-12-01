# Contributing

## Branches and commits

- Protect `main`; merge changes by pull request after CI passes.
- Branch names: `feat/short-description`, `fix/short-description`, `docs/short-description`.
- Commit subjects: `feat: ...`, `fix: ...`, `docs: ...`, `test: ...`, `chore: ...`.
- Keep each pull request narrow and describe user impact, data-source changes, and validation performed.

## Safety rules

- Do not add credentials, applicant data, private member data, or production exports.
- Do not scrape or republish jobs without written permission and a reviewed data agreement.
- Application links must be HTTPS and must resolve directly to the participating dealer's own approved domain.
- A connector failure must return the reviewed local fallback; it must never expose a broken application flow.
- Do not connect this pilot to an ADAGP production system without separate approval, security review, and launch plan.

## Before opening a pull request

```bash
npm run validate
```

