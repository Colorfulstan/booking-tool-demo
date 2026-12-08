# Use Netlify for the initial Deployment and demo host for the frontend

Date: 2026-12-08 | Status: proposed | Form: short

## Context

For the learning plan we need a frontend host to work with CI pipelines, Server-side-rendering (SSR) and Incremental static regeneration (ISR).

## Options

- **A: Serverless Platform now, Production Host later** – costs: Will require a later migration to a production host when adding the database and API. ISR on these platforms usually is their own method and will not translate to a VPS Host for example where it would require dedicated caching setup. So some things will need to be (re-)learned at a later point.
- **B: Production Host now** – costs: Right now the plan did not cover the neccessary topics to make an educated decision on this topic, so it will require additional off-plan learning or reliance on AI suggestions.
- **C: Run locally now, Production Host later** – costs: No live link to the current status during job-search and no hands-on experience with ISR / SSR.

## Decision

In the context of looking for a host for the frontend, facing the decision between a temporary demo host and the actual production host, I decided for **Option A (Severless Platform now, Production host later), specifically using netlify** and against using a production host right away or only running it locally, to achieve a live deployment with ISR capabilities, accepting a later migration to a production host and a change needed in ISR handling later on.

## Consequences

- We will need to change the host later on and need to prevent using netlify specific features and code to prevent additional work on that migration.
- Learnings on ISR and its setup will need to be updated later on the other host.

## Revisit when

- Cost of change: Changing deployment configuration on the repository
- Learning plan requires NestJs to be deployed – keeping netlify from that point on is not an option

## Consequences after building

<!--Leave empty until it is built. Then: what happened, compared with "Consequences" above.-->
