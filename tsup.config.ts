import { defineConfig } from "tsup";

export default defineConfig({
  entry: {
    index: "src/index.ts",
    "cli/main": "src/cli/main.ts",
  },
  format: ["esm", "cjs"],
  // Declarations are emitted by `tsc` (see the `build` script). tsup's dts
  // generation relies on rollup-plugin-dts, which uses the TypeScript compiler
  // API and is not compatible with the TypeScript 7 native compiler.
  dts: false,
  clean: true,
  splitting: false,
  sourcemap: true,
  minify: false,
  target: "node16",
  outDir: "dist",
});
