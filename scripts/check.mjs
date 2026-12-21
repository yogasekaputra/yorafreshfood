import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const files = readdirSync("dist", {
  recursive: true,
  withFileTypes: true,
}).filter((f) => f.isFile());
const html = readFileSync("dist/katalog/index.html", "utf8");
const master = JSON.parse(readFileSync("src/master.json", "utf8"));
const products = JSON.parse(readFileSync("src/db.generated.json", "utf8"));
const shrimp = products.filter((p) => p.category === "Udang");
assert.equal(
  (html.match(/<article /g) || []).length,
  products.length - shrimp.length + Number(shrimp.length > 0),
);
assert.ok(html.includes("Content-Security-Policy"));
for (const f of files) {
  assert.doesNotMatch(f.name, /sqlite|master\.json|admin\.|\.env|\.map$/i);
  if (/\.(html|js)$/.test(f.name)) {
    const text = readFileSync(f.parentPath + "/" + f.name, "utf8");
    for (const p of master.filter((p) => p.private))
      assert.ok(!text.includes(String(p.id)));
  }
}
console.log("Public build checks passed");
