import { defineConfig } from "tsup";
export default defineConfig({
  entry: { index: "src/index.ts", meta: "src/meta.ts" },
  format: ["esm", "cjs"],
  dts: true, clean: true, treeshake: true, splitting: true,
  external: ["react"], target: "es2020",
});
