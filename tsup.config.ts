import { defineConfig } from "tsup";

export default defineConfig([
  // library
  {
    entry: { index: "src/index.ts" },
    format: ["esm", "cjs"],
    dts: true,
    sourcemap: true,
    target: "es2020",
    outDir: "dist",
    clean: true
  },
  // cli
  {
    entry: { cli: "src/cli/index.ts" },
    format: ["esm"], // Node18+ supports ESM
    dts: false,
    outDir: "dist/cli",
    sourcemap: false,
    target: "node18",
    clean: false,
    banner: { js: "#!/usr/bin/env node" }
  }
]);
