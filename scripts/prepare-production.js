import fs from "node:fs";
import assert from "node:assert/strict";
import { join } from "node:path";
const read = (f) => JSON.parse(fs.readFileSync(f, "utf8"));
const base = process.argv[2] || "..";
const src = read(join(base, "master_product_yora_fresh_food.json"));
const full = read(join(base, "yora_customer_reviews.json"));
const anonymous = read(join(base, "yora_customer_reviews_anonymous.json"));
const data = read("storage/import/yora-mysql.json");
const details = read("src/data/productDetails.json");
assert.deepEqual(
  full.reviews.map(({ buyer, order_number, ...r }) => r),
  anonymous.reviews,
);
assert.deepEqual(full.metadata, anonymous.metadata);
assert.equal(full.reviews.length, full.metadata.extracted);
assert.equal(data.products.length, src.metadata.total_products);
assert.equal(data.variants.length, src.metadata.total_variations);
assert.equal(data.archived_variations.length, src.metadata.archived_variations);
const tables = {};
function add(t, ...values) {
  (tables[t] ??= []).push(values);
}
for (const p of data.products) {
  const original = src.products.find((x) => x.product_id === p.id);
  assert.equal(original.description, p.description);
  const { variations, description, images, cover_image, ...extra } = original;
  add(
    "products",
    p.id,
    p.title,
    p.original,
    p.category,
    p.hidden,
    p.sort_order,
    p.group_name,
    p.description,
    details[p.id]?.thumb ?? null,
    p.category_id,
    p.category_path,
    extra,
  );
}
for (const v of data.variants) {
  const original = src.products
    .find((p) => p.product_id === v.product_id)
    .variations.find((x) => x.variation_id === v.id);
  assert.deepEqual(
    [v.stock, v.price, v.label],
    [original.stock, original.price, original.variation_name || "Standar"],
  );
  const { shipping_channels, variation_image, ...extra } = original;
  add(
    "variants",
    v.id,
    v.product_id,
    v.label,
    v.price,
    v.available,
    v.sort_order,
    v.stock,
    v.sku,
    v.weight_gram,
    v.dimensions_cm,
    v.min_purchase_qty,
    v.max_purchase_qty,
    v.days_to_ship.configured_days,
    extra,
  );
  for (const [channel, x] of Object.entries(shipping_channels))
    add(
      "shipping_channels",
      v.id,
      channel,
      +(x.enabled === "Aktif"),
      +(x.seller_cover_fee === "Aktif"),
      x.channel_fee,
      x.fee_setting,
    );
}
for (const i of data.images)
  add(
    "product_images",
    null,
    i.product_id,
    i.variant_id,
    i.role,
    i.position,
    i.url,
    i.path,
  );
for (const a of data.archived_variations)
  add("archived_variants", a.variation_id, a.product_id, a);
const reviews = [];
for (const r of full.reviews) {
  const p = data.products.find((p) => p.id === r.product_id);
  assert(p && r.rating >= 1 && r.rating <= 5);
  const id = full.metadata.page * 10000 + r.source_row;
  const publish =
    (!r.truncated ||
      (id === 570003 && r.comment === "Kesegaran:Fresh\nKebersihan:Bagus")) &&
    !p.hidden &&
    !!r.comment.trim();
  add(
    "customer_reviews",
    id,
    p.id,
    r.rating,
    r.comment,
    r.reviewed_at.replace("T", " ") + ":00",
    +r.truncated,
    +publish,
    r.variation,
    r.seller_reply,
    {
      photos: r.photos,
      videos: r.videos,
      product_name: r.product_name,
      product_image: r.product_image,
    },
  );
  add("review_private", id, r.buyer, r.order_number, r.source_row);
  if (publish && r.rating === 5)
    reviews.push({
      id,
      product_id: p.id,
      rating: r.rating,
      comment: r.comment,
      truncated: r.truncated,
      date: r.reviewed_at.slice(0, 10),
    });
}
reviews.sort((a, b) => b.date.localeCompare(a.date) || a.id - b.id);
reviews.splice(10);
const { toko } = read(join(base, "yora-fresh-food-shopee.json"));
const store = {
  name: toko.nama,
  username: toko.username,
  shop_id: toko.id,
  location: toko.lokasi,
  operations: toko.operasional,
  marketplaces: read("src/marketplaces.json"),
  site: read("src/data/siteContent.json"),
};
add("import_metadata", "store", store);
add("import_metadata", "catalog", src.metadata);
add("import_metadata", "reviews", full.metadata);
const literal = (x) => {
  assert(x !== undefined);
  if (x === null) return "NULL";
  if (typeof x === "number") {
    assert(Number.isSafeInteger(x));
    return String(x);
  }
  const s = typeof x === "string" ? x : JSON.stringify(x);
  return "CONVERT(X'" + Buffer.from(s).toString("hex") + "' USING utf8mb4)";
};
const sql = [
  fs.readFileSync("database/schema.sql", "utf8"),
  "START TRANSACTION;",
];
for (const [table, rows] of Object.entries(tables)) {
  for (let n = 0; n < rows.length; n += 25)
    sql.push(
      "INSERT INTO " +
        table +
        " VALUES " +
        rows
          .slice(n, n + 25)
          .map((r) => "(" + r.map(literal).join(",") + ")")
          .join(",\n") +
        ";",
    );
  console.log(table, rows.length);
}
sql.push("COMMIT;");
fs.writeFileSync("storage/import/yora-production.private.sql", sql.join("\n"));
fs.writeFileSync(
  "src/data/reviews.json",
  JSON.stringify(
    {
      reviews,
      distribution: full.metadata.shop_distribution,
      total: full.metadata.total_reviews,
      store,
    },
    null,
    2,
  ),
);
