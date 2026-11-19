import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Project convention: declare functions with const, not `function`
      "func-style": ["error", "expression"],
      // Project convention: named exports only
      "import/no-default-export": "error",
    },
  },
  {
    // Files that Next.js and tooling load through their default export
    files: [
      "src/app/**/{page,layout,template,default,not-found,error,global-error,loading}.tsx",
      "*.config.{ts,mjs}",
    ],
    rules: {
      "import/no-default-export": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
