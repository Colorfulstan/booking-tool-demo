# Booking tool

A learning project: providers offer discrete time slots and customers book them.

[Demo Link](https://booking-tool-demo.netlify.app/)

Purpose of this project is learning various topics on system design and architecture and getting practice with Tools and Techniques to make and document decisions
and getting a basic technical understanding of important system design aspects like login, containerization, databases and more.

## Architecture decisions

Check the "Revisit when" column at the end of each phase. A trigger that has fired means the ADR gets reopened.

| ADR                                                                                                             | Status   | Revisit when                                                                               |
| --------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------ |
| [0001 AI implements only repetition and boilerplate](docs/adr/0001-ai-takes-repetition-and-boilerplate.md)      | accepted | New job; pieces take over 1.5× their estimate; after each phase, adjust "always generated" |
| [0002 Netlify as demo host for the frontend](docs/adr/0002-netlify-as-demo-host-for-frontend.md)                | accepted | Phase 5: writing the production-host ADR                                                   |
| [0003 Deploy to netlify through Github Actions and netlify-cli](docs/adr/0003-deploy-through-github-actions.md) | accepted | Phase 5: Changing the host                                                                 |

## Diagrams

None yet.

## Development

Code lives in `apps`

- `apps/web` - Nuxt Frontend. See `apps/web/README.md` for details on how to work in it.

### Running locally

```
pnpm install
pnpm dev:web
```

### Building for production

```
pnpm --filter @booking/web lint
pnpm --filter @booking/web test
pnpm --filter @booking/web build
```

## CI - Github Actions

Ci is setup to run basic validation on each push (`main` and `pull_request`) through linting, tests and building the artifact.
Deployment is setup for pushes on `main`.
