import { splitFish, fishListing } from "../src/fishProducts.js";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { master } from "../server/database.js";
const read = (path) => JSON.parse(readFileSync(path, "utf8"));
const data = read("src/data/productDetails.json");
const products = master();
assert.equal(
  Object.keys(data).length,
  products.filter((p) => !p.private).length,
);
const files = new Set();
for (const p of products) {
  const info = data[p.id];
  if (p.private) {
    assert.equal(info, undefined);
    continue;
  }
  assert(info.description?.trim() && info.cover && info.thumb);
  assert.deepEqual(
    Object.keys(info.variants).sort(),
    p.variants.map((v) => String(v.id)).sort(),
  );
  for (const path of [
    info.cover,
    info.thumb,
    ...info.gallery,
    ...Object.values(info.variants).map((v) => v.image),
  ].filter(Boolean)) {
    assert(/^\/produk\/[\w-]+\.webp$/.test(path));
    assert(existsSync("dist" + path), path);
    files.add(path);
  }
}
const html = readFileSync("dist/index.html", "utf8");
assert(html.includes('id="product-grid"') && html.includes("Produk terlaris"));
assert(!html.includes("6281200000000") && !html.includes("6281234567890"));
console.log(
  Object.keys(data).length +
    " produk publik, " +
    files.size +
    " foto dan thumbnail terverifikasi",
);

const feedback = read("src/data/reviews.json");
assert.equal(feedback.reviews.length, 10);
assert.equal(
  Object.values(feedback.distribution).reduce((n, value) => n + value, 0),
  feedback.total,
);
assert(html.includes("Ulasan pelanggan"));
for (const review of feedback.reviews) {
  assert(data[review.product_id]);
  assert.deepEqual(Object.keys(review).sort(), [
    "comment",
    "date",
    "id",
    "product_id",
    "rating",
    "truncated",
  ]);
}
assert(!/order_number|review_private|"buyer":|seller_reply/.test(html));

assert(
  products.every((p) =>
    p.variants.every(
      (v) =>
        Number.isInteger(v.stock) &&
        v.stock >= 0 &&
        v.available === v.stock > 0,
    ),
  ),
);

assert.equal(feedback.reviews.filter((r) => r.truncated).length, 1);
assert(feedback.reviews.every((r) => r.rating === 5));
assert.equal((html.match(/<article /g) || []).length, 10);
assert.equal((html.match(/data-product="/g) || []).length, 10);
assert(
  html.indexOf("Kenapa harus Yora") >= 0 &&
    html.indexOf("Kenapa harus Yora") < html.indexOf('id="terlaris"'),
);
assert(!html.includes("search-input"));
assert(
  !/<header[\s\S]*?(Testimoni|Tanya Jawab|Hubungi Kami)[\s\S]*?<\/header>/.test(
    html,
  ),
);

for (const page of [html, readFileSync("dist/katalog/index.html", "utf8")])
  assert.doesNotMatch(page, /"(?:stock|available)"\s*:|stok habis|\(habis\)/i);

const ratings = read("src/data/shopeeRatings.json");
assert.deepEqual(
  Object.keys(ratings),
  Object.keys(read("src/data/shopeeSales.json")),
);
assert(Object.values(ratings).every((n) => n > 0 && n <= 5));
assert.equal((html.match(/Best Seller/g) || []).length, 10);

const mixedFish = products.find((p) => p.id === fishListing);
const separateFish = splitFish(mixedFish);
assert.equal(separateFish.length, 10);
assert.equal(new Set(separateFish.map((p) => p.id)).size, 10);
for (const p of separateFish) {
  assert.equal(p.variants.length, 1);
  assert.equal(p.id, p.variants[0].id);
  assert.equal(
    p.variants[0].price,
    mixedFish.variants.find((v) => v.id === p.id).price,
  );
}
