# Deploy to netlify through Github Actions and netlify-cli

Date: 2026-12-18 | Status: accepted | Form: short

## Context

We need to ensure the build on netlify is properly linted and tests did run before the deploy happens. We want failures to be easy to review and understand and to keep the setup only loosely coupled to netlify itself, because the host will change later on.

To be considered in this decision are: additional ceremony needed for changes, time spent on setting up the github actions and having to add secrets to the repository.

## Options

- **A: Protect main and make changes through Pull-requests** - costs: Getting changes to main takes extra ceremony.
- **B: Deploy to netlify through github actions** - costs: Secrets in the repository settings. Spend time on setting up the github actions to deploy through netlify-cli.
- **C: Setting up a netlify.toml in the frontend workspace and include lint and test in their build command** - costs: Bad visibility of failure reasons (single log stream), additional place to check for logs (netlify), extra netlify configuration-file within the project files. This also needs to be rebuild when the host changes.
- **D: Keep the Git integration as is and run quality gate in github actions** - cost: The quality gate might fail while netlify deploys an untested build.

## Decision

In the context of choosing a way to ensure linting and tests run before the netlify build is deployed, facing the decision between "A: Protect main and make changes through Pull-requests", "B: Deploy to netlify through github actions", "C: Setting up a netlify.toml in the frontend workspace and include lint and test in their build command" and "D: Keep the Git integration as is and run quality gate in github actions", **I choose Option "B: Deploy to netlify through github actions"** to achieve better review of failures, a setup of the CI configuration that is loosely coupled to the host and learning opportunity in setting up the deployment, accepting Secrets for netlify in the repository and additional time spent on setting up the github actions to deploy through the netlify-cli.

## Consequences

- There are no automatic preview deploys from netlify, they need to be setup explicitely when needed
- The netlify Token with account-wide access is passed to third-party code (netlify-cli) on every deploy. A Supply-chain attack there pottentially holds a risk for all the projects and user data on the account. In this demo case this is not an issue because I only host this demo on there and will remove it in Phase 5 of the plan when moving to the final host.
- The setup will take more time to complete

## Revisit when

- Changing the Host (in Phase 5)
  - remove the netlify secrets from repository settings
  - remove the Token from netlify
  - change deployment job to the new Host
  - remove `NITRO_PRESET: netlify` in build step (This tells the frontend build step to produces artifacts for netlify)
  - mark ADR 0002 as superseeded (by the hoster ADR)

## Consequences after building

- It took a lot longer then anticipated but still in a reasonable timeframe
- It needed a couple of rounds to get the github actions workflow right
  - Reusing the lint_and_test job in the deploy workflow
  - Handing off the build artifacts between jobs made the workflow more complex through an extra input to only trigger the artifacts-upload (needed in the deploy-step) when we want to deploy instead of on every commit
  - setting up the netlify deploy through premade actions happened to be out of date so I needed to go with the netlify CLI. There was some experimentation needed because the CLI does it's own build when not called with `--no-build` and the paths to the deploy artifacts (`--dir` and `--function`) need to be passed in from the project (git) root when no `netlify.toml` is present.
- See also [ADR 0002 - Consequences](./0002-netlify-as-demo-host-for-frontend.md#Consequences)
