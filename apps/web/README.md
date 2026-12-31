# Booking Demo Nuxt Frontend

A Nuxt 4 frontend organized by **feature** instead of file type.

---

## Structure

Each feature owns its components, composables, stores, pages, types, and translations.

All features live under `app/features/`. Each one is a self-contained module with its own folders:

| Folder         | Description                             |
| -------------- | --------------------------------------- |
| `components/`  | Vue components                          |
| `composables/` | Composables                             |
| `stores/`      | Pinia stores                            |
| `types/`       | TypeScript types                        |
| `pages/`       | File-based routing per feature          |
| `locales/`     | i18n translation files, auto-namespaced |
| `index.ts`     | shared API of a feature for outside use |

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
Shared Code goes into the `app` Folder structure according to Nuxt conventions.
`components`, `utilities` and `composables` are auto-imported through Nuxt.

### Boundary Rules

- No Cross-feature imports: Features should not directly import from each other. If they must interact, go through the public interface (`index.ts`).
- Enforce a public API per feature: Expose only what other parts of the app are allowed to use via an entry file (`index.ts`).
- Keep root-folders strict: Only truly reusable, feature agnostic code belongs here. Logic that serves only one feature belongs in the features' folder. Extract only when real duplication shows up.
- One-way dependencies: Higher layers (`app`) can depend on `features` and `shared`, `features` can depend on `shared`

Boundary rules are enforced using `eslint-plugin-boundaries`. Shared components within app are implicitely allowed everywhere
through the nuxt auto-import setup.

---

## License

MIT

---

## Starter Credits

Project setup is based on [nuxt-feature-starter](https://github.com/orazchollaev/nuxt-feature-starter).

Changes to the original setup:

- Removed auto-import of the features folders code to enforce boundary rules using `eslint-plugin-boundaries`
- removed `imports.hooks.ts` and `components.hooks.ts`
- removed the `watch` paths from `nuxt.config.ts`: Nuxt compares strings exactly, so the globs never matched
- Changed imports within the `create:feature` template to explicite imports

- TODO: add changes made here

---
