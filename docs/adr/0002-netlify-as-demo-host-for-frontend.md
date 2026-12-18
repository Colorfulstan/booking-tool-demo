# Use Netlify for the initial Deployment and demo host for the frontend

Date: 2026-12-16 | Status: accepted | Form: short

## Context

For the first Phases of the learning plan we need:

- Nuxt hosting - Phase 1 / Next.js hosting in an optional stretch goal in Phase 2
- Github Actions for CI pipeline (lint and tests)
- Hybrid rendering (prerendered marketing pages, SSR for public listings, Listing Detail Pages with ISR, client-side booking area) - Phase 2
  Starting with Phase 5, we will also need:
- Docker / Docker-compose on the server (running Postgres and an Identity provider) with networking
- Nest.js hosting (API)
  If we want to make the Demo GDPR conform, we need to ensure an EU hosting or a valid transfer mechanism once personal data reaches the server.
  For the first phases the hosting should be cheap or free.

## Options

- **A: Serverless Platform now, Production Host later** – costs: Will require a later migration to a production host when adding the database and API.
- **B: Production Host now** – costs: Right now the plan did not cover the neccessary topics to make an educated decision on this topic, so it will require additional off-plan learning or reliance on AI suggestions. Also production host costs pile up during the time we don't actually need it in the first 4 Phases of the learning plan.
- **C: Run locally now, Production Host later** – costs: No deploy pipeline and no hands-on experience with ISR / SSR.

## Decision

In the context of looking for a host for the frontend, facing the decision between a temporary demo host, the final production host or running it only locally, I decide for **Option A (Severless Platform now, Production host later), specifically using netlify** and against a production host right away or running it locally only, to achieve a live deployment with hybrid rendering capabilities, accepting a later migration to a production host. Netlify was choosen as one of many equally valid platforms for this app size as they all offer similar free tier hosting with easy Github deployment setup. That Netlify does not have an EU region host is acceptable because only with Phase 4 are we starting to have personal data going into the app (adding login) and only with Phase 5 are we deploying the backend holding this data.

## Consequences

- We will need to change the host later on and need to prevent using netlify specific code to prevent additional work on that migration. Cost: Adding or changing Github actions configurations depending on the way we deploy to netlify (Git Integration or Github Actions).
- ISR is tied to Netlify's CDN. Cost: Caching will need to change on the production host.

## Revisit when

- Reaching Phase 5 production deployment (Nest.js, Docker) writing the production-host ADR

## Consequences after building

<!--Leave empty until it is built. Then: what happened, compared with "Consequences" above.-->

- Decided to go with the github Actions route in [ADR 0003](./0003-deploy-through-github-actions.md)
