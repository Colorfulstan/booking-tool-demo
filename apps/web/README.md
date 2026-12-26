# Booking Demo Nuxt Frontend

A Nuxt 4 frontend organized by **feature** instead of file type.

---

## Structure

Each feature owns its components, composables, stores, pages, types, and translations.

All features live under `app/features/`. Each one is a self-contained module with its own folders:

| Folder         | Description                                       |
| -------------- | ------------------------------------------------- |
| `components/`  | Vue components, auto-imported with feature prefix |
| `composables/` | Composables, auto-imported globally               |
| `stores/`      | Pinia stores, auto-imported globally              |
| `types/`       | TypeScript types, manual import only              |
| `pages/`       | File-based routing per feature                    |
| `locales/`     | i18n translation files, auto-namespaced           |

---

## Setup

```bash
pnpm install
pnpm dev
pnpm build
```

Scaffold a new feature:

```bash
pnpm create:feature <name>
```

---

## Feature Boundaries

Each Feature gets a folder in `app/features`. Slice them by rough Domain, not too thinly.

### Boundary Rules

- No Cross-feature imports: Features should not directly import from each other. If they must interact, go through the public interface (`index.ts`).
- Enforce a public API per feature: Expose only what other parts of the app are allowed to use via an entry file (`index.ts`).
- Keep `shared/` strict: Only truly reusable, feature agnostic code belongs here. Logic that serves only one feature belongs in the features' folder. Extract only when real duplication shows up.
- One-way dependencies: Higher layers (`app`) can depend on `features` and `shared`, `features` can depend on `shared`

TODO: enforce boundaries with tooling (https://www.npmjs.com/package/eslint-plugin-boundaries)

- Prevent deep imports (only index.ts within a feature folder)

---

## License

MIT

---

## Starter Credits

Project setup is based on [nuxt-feature-starter](https://github.com/orazchollaev/nuxt-feature-starter).

Changes to the original setup:

- TODO: add changes made here

---
