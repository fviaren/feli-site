import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // Same alias as tsconfig.json, so tests import like the app does
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    // Unit tests only; the end-to-end tests run in Playwright
    include: ["src/**/*.test.ts", "scripts/**/*.test.mts"],
    // On Windows, VS Code can open the folder as "c:\" instead of "C:\", and
    // the default pool then loads Vitest twice and every suite fails. VM
    // threads don't have that problem, and pure-logic tests don't need more
    pool: "vmThreads",
  },
});
