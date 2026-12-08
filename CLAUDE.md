# Booking tool

A learning project: a booking tool where providers offer discrete time slots and customers book them.
It is built phase by phase along a 12-month frontend-architect → fullstack learning plan.

## Stack

Nuxt 4, TypeScript (strict), NestJS, PostgreSQL, Docker Compose, GitHub Actions.
Hosting is decided in steps, one ADR each: a demo host for the frontend in Phase 1, the identity provider in Phase 3, the production host in Phase 5.

## Layout

- `apps/web` – Nuxt app (from Phase 1, week 3)
- `apps/api` – NestJS API (from Phase 3)
- `docs/adr/` – Architecture Decision Records: context, options, decision, consequences. Numbered `NNNN-short-title.md`. Short or full form, named in the header; when to use which is in `docs/reviews/rubrics/adr.md`.
- `docs/diagrams/` – C4, ER and deployment diagrams

## Working rules

- Start an ADR with status `proposed` when a decision comes up (context, options, criteria); write the decision and set it to `accepted` when decided; add the consequences after it is built.
- The README links to every ADR and diagram; keep it current at the end of each phase.
- Architecture artifacts and milestones are reviewed with `/review` (`.claude/skills/review/SKILL.md`, rubrics in `docs/reviews/rubrics/`). Review files are private and never go into this repository.
