# Deploy to netlify through Github Actions and netlify-cli

Date: 2026-12-18 | Status: accepted | Form: short

## Context

Using the Git integration of Netlify does not allow us to run `lint` and `test` before netlify builds and deploys on their end.
We need to ensure the build on there is properly linted and tests did run before the deploy happens.
To be considered in this decision are: additional ceremony needed for changes, time spent on setting up the github actions and having to add secrets to the repository.

## Options

- **A: Protect main and make changes through Pull-requests** – costs: Getting changes to main takes extra ceremony.
- **B: Deploy to netlify through github actions** – costs: Secrets in the repository settings. Spend time on setting up the github actions to deploy through netlify-cli.

## Decision

In the context of choosing a way to ensure linting and tests run before the netlify build is deployed,
I choose Option B: Deploy to netlify through github actions and against Option A: Protect main and make changes through Pull-requests,
accepting Secrets for netlify in the repository and additional time spent on setting up the github actions to deploy through the netlify-cli.

## Consequences

- Secrets in the repository for netlify, can be removed later on in Phase 5
- Time spent on github actions, well spent to get some more hands-on practice

## Revisit when

- Changing the Host (in Phase 5)
  - remove the netlify secrets
  - change deployment job to the new Host
  - remove `NITRO_PRESET: netlify` in build step

## Consequences after building

<!--Leave empty until it is built. Then: what happened, compared with "Consequences" above.-->
