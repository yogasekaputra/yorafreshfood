import { posts } from "../src/posts.js";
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

const blog = readFileSync("dist/blog/index.html", "utf8");
assert.equal((blog.match(/<article /g) || []).length, 3);
for (const page of [blog, html, readFileSync("dist/index.html", "utf8")]) {
  const footer = page.split("<footer>")[1];
  assert(
    footer.includes('id="hubungi-kami"') &&
      footer.includes('id="tentang-kami"'),
  );
}

assert.equal(
  (
    blog.match(
      /href="#(?:resep|tips-dapur|panduan-produk|gizi-keluarga|usaha-grosir)"/g,
    ) || []
  ).length,
  5,
);

assert.equal(new Set(posts.map((p) => p.slug)).size, posts.length);
for (const post of posts) {
  const html = readFileSync("dist/blog/" + post.slug + "/index.html", "utf8");
  assert(html.includes("<title>" + post.title + " | Yora Fresh Food</title>"));
  assert(html.includes("/blog/#" + post.category.id));
}
