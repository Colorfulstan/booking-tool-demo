# TODO

Deferred work. Each entry has a trigger: check it when that happens.

## Remove i18n

- **When:** the starter pages (home, todo example) are replaced with the real booking UI.
- **Why:** the app stays English only. i18n is a leftover from the Nuxt starter. If a second language is needed after all, it will be German, not French.
- **What:**
  - [ ] Replace `t()` / `useI18n()` in `apps/web/app` with plain text, including `Header.vue`, `Footer.vue` and `error.vue`
  - [ ] Remove the language switch in `Header.vue`
  - [ ] Remove `@nuxtjs/i18n` and its config, watch paths and module in `nuxt.config.ts`
  - [ ] Delete `apps/web/i18n/`, `config/hooks/i18n.hooks.ts` (and its export) and the features' `locales/` folders
  - [ ] Remove `--with-i18n` from `create-feature.mjs`
  - [ ] Remove `featureLocales` from `eslint.config.boundaries.mjs`
  - [ ] Remove the `locales/` row and the translations mention from `apps/web/README.md`
