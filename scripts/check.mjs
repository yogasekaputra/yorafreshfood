import { publicProducts } from "../server/database.js";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const files = readdirSync("dist", {
  recursive: true,
  withFileTypes: true,
}).filter((f) => f.isFile());
const html = readFileSync("dist/katalog/index.html", "utf8");
const master = JSON.parse(readFileSync("src/master.json", "utf8"));
const products = publicProducts(master);
assert.equal(
  (html.match(/data-product="/g) || []).length,
  Math.min(products.length, 12),
);
assert(
  html.includes("Katalog produk") &&
    html.includes("search-input") &&
    !html.includes('id="testimoni"'),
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

assert(html.includes('id="order-form"') && html.includes("Kirim pesanan"));
