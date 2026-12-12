import { build } from "esbuild";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const dir = mkdtempSync(join(tmpdir(), "ts-"));
writeFileSync(join(dir, "app.js"), `import { Home } from "whoicon"; console.log(Home);`);
const r = await build({ entryPoints: [join(dir, "app.js")], bundle: true, minify: true, format: "esm", write: false, external: ["react"], nodePaths: [process.cwd() + "/node_modules"] });
const code = r.outputFiles[0].text;
const leaked = ["Coffee", "ShoppingCart", "Camera", "Folder"].filter((n) => code.includes(`"${n}"`));
console.log(`bundle size with 1 icon: ${code.length} bytes`);
if (leaked.length) { console.error("✘ tree-shaking failed, leaked:", leaked); process.exit(1); }
console.log("✔ tree-shaking OK (only Home included)");
