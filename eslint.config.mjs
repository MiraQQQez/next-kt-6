import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // Игнорировать правило @theme для Tailwind CSS v4
  {
    rules: {
      "css/no-unknown-at-rules": ["error", {
        ignoreAtRules: ["theme", "apply", "variants", "responsive", "screen"]
      }]
    }
  }
]);

export default eslintConfig;
