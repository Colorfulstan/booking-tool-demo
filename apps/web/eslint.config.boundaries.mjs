import boundaries from "eslint-plugin-boundaries"
import { fileURLToPath } from "node:url"

export default {
  plugins: {
    boundaries,
  },
  settings: {
    "import/resolver": {
      typescript: {
        project: fileURLToPath(new URL("./.nuxt/tsconfig.app.json", import.meta.url)),
      },
    },
    "boundaries/elements": [
      { type: "featureComponent", pattern: "app/features/*/components", capture: ["feature"] },
      { type: "featureComposable", pattern: "app/features/*/composables", capture: ["feature"] },
      { type: "featureLocales", pattern: "app/features/*/locales", capture: ["feature"] },
      { type: "featurePage", pattern: "app/features/*/pages", capture: ["feature"] },
      { type: "featureStore", pattern: "app/features/*/stores", capture: ["feature"] },
      { type: "featureType", pattern: "app/features/*/types", capture: ["feature"] },
      { type: "feature", pattern: "app/features/*", capture: ["feature"] },
      { type: "app", pattern: "app" },

      //   { type: "component", pattern: "components/*/*" },
      //   { type: "module", pattern: "modules/*" },
    ],
    "boundaries/files": [
      { pattern: "**/*.spec.ts", category: "test" },
      { pattern: "**/*.css", category: "style" },
      { category: "featureIndex", pattern: "app/features/*/index.ts", capture: ["feature"] },
    ],
  },
  rules: {
    // ...boundaries.configs.recommended.rules,
    "boundaries/dependencies": [
      2,
      {
        // all non-feature components, composables and utilities are auto-imported by nuxt
        //  and therefore not checked by this plugin
        default: "disallow",
        policies: [
          {
            // allow all imports within the same feature
            allow: {
              to: {
                element: {
                  captured: { feature: "{{ from.element.captured.feature }}" }, // https://www.jsboundaries.dev/docs/selectors/#template-example
                },
              },
            },
          },
          {
            // feature index files are allowed everywhere
            allow: {
              to: {
                file: { categories: "featureIndex" },
              },
            },
          },
          {
            // code outside of features is allowed everywhere
            allow: {
              to: {
                element: { type: "app" },
              },
            },
          },
        ],
      },
    ],
  },
}
