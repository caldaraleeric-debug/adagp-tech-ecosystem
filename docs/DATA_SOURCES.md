# Data sources and link policy

## Current pilot data

The repository contains a deliberately small sample dataset. Dealer names, locations, and career-page URLs are included only to demonstrate the interface. Job titles and dates are illustrative and are **not live-feed results**.

The career-page examples were checked against dealer-owned sites during initial assembly. They still require recurring human review because dealer sites and openings change.

## Application-link policy

Every job record names an `allowedApplyHost`. Validation requires:

1. HTTPS.
2. The application URL hostname to exactly match the approved dealer-owned host (or its subdomain).
3. No aggregator, redirector, social network, or general job board.

## External connectors

The Workable adapter is only a normalization boundary. Before enabling a real feed, obtain dealer authorization, confirm Workable account/API terms, keep any token server-side, document refresh and removal behavior, and test rate limits and outage handling. A successful mock test is not proof of live-feed access.

