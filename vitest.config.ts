import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    watch: false,
    includeSource: ["src/**/*.ts"],
    isolate: false,
    maxWorkers: 1,
    // Disable the results cache so the file order is deterministic
    // (otherwise "failed files run first" would flip the order on the next run).
    cache: false,
  },
});
