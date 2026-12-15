import { defineConfig } from "oxlint";
import config from "two-stroke/oxlint.config.mjs";

export default defineConfig({
  ...config,
  ignorePatterns: [...(config.ignorePatterns ?? []), "**/__definitions__/**"],
  // Every file here runs in Node, not in a worker.
  overrides: [
    ...(config.overrides ?? []),
    { files: ["src/*.mjs", "test/*.mjs"], rules: { "import/no-nodejs-modules": "off" } },
  ],
});
