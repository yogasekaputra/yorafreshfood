import { pool } from "../server/database.js";
import { catalog, testimonials } from "../server/public-data.js";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const read = (f) => JSON.parse(readFileSync(f, "utf8"));
const db = pool(process.env);
try {
  const products = await catalog(db, { includeStock: true }),
    feedback = await testimonials(db);
  const master = read("src/master.json");
  const info = read("src/data/productDetails.json");
  assert.deepEqual(feedback, read("src/data/reviews.json"));
  assert.equal(products.length, master.filter((p) => !p.private).length);
  for (const p of products) {
    const d = info[p.id];
    const seed = master.find((x) => x.id === p.id);
    assert(d && !seed.private);
    assert.equal(p.description, d.description);
    assert.equal(p.thumb, d.thumb);
    assert.equal(p.cover, d.cover);
    assert.deepEqual(p.gallery, d.gallery);
    assert.equal(p.variants.length, seed.variants.length);
    for (const v of p.variants) {
      const s = seed.variants.find((x) => x.id === v.id);
      assert.deepEqual(
        [v.price, v.stock, v.available, v.label],
        [s.price, s.stock, s.available, s.label],
      );
      assert.equal(v.photo, d.variants[v.id].image || p.cover);
    }
  }
  const [[totals]] = await db.query(
    "SELECT COUNT(*) n,SUM(stock) qty,SUM(available) live FROM variants",
  );
  assert.deepEqual([totals.n, +totals.qty, +totals.live], [160, 3602, 60]);
  const [[r]] = await db.query(
    "SELECT count(*) n,sum(truncated) partial_count FROM customer_reviews",
  );
  assert.equal(r.n, 15);
  assert.equal(+r.partial_count, 6);
  for (const [t, count] of Object.entries({
    products: 54,
    archived_variants: 17,
    shipping_channels: 480,
    product_images: 303,
  })) {
    const [[row]] = await db.query("SELECT COUNT(*) n FROM " + t);
    assert.equal(row.n, count);
  }
  console.log(
    "Snapshot OK:",
    products.length,
    "public products,",
    feedback.reviews.length,
    "published reviews",
  );
} finally {
  await db.end();
}
