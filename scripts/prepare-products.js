import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  copyFileSync,
  existsSync,
} from "node:fs";
import assert from "node:assert/strict";
import sharp from "sharp";
const json = (file) => JSON.parse(readFileSync(file, "utf8"));
const source = json(process.argv[2]);
const master = json("src/master.json");
const notes = json("scripts/descriptions.json");
const out = "storage/import/";
const rows = {
  metadata: { ...source.metadata, schema_version: 1, currency: "IDR" },
  products: [],
  archived_variations: source.archived_variations,
  variants: [],
  images: [],
};
const details = {};
const copied = new Set();
mkdirSync(out, { recursive: true });
mkdirSync("public/produk", { recursive: true });
for (const p of source.products) {
  const id = p.product_id;
  const m = master.find((x) => x.id === id);
  assert(
    m &&
      m.original === p.product_name &&
      m.variants.length === p.variations.length,
    "Master berbeda: " + id,
  );
  assert(!rows.products.some((x) => x.id === id));
  const group = p.category_path.endsWith("/Poultry")
    ? "Unggas/Ayam"
    : p.category_path.endsWith("/Beef") || m.title === "Bakso Sapi"
      ? "Daging Sapi"
      : m.category === "Pelengkap"
        ? "Pelengkap"
        : "Seafood";
  const description = p.description || notes[id];
  assert(description);
  const { variations, images, cover_image, product_id, ...fields } = p;
  rows.products.push({
    id,
    ...fields,
    original: p.product_name,
    sort_order: master.indexOf(m),
    title: m.title,
    category: m.category,
    group_name: group,
    hidden: +m.private,
    description,
    description_source: p.description ? "source" : "editorial",
  });
  async function image(url, role, position = 0, variation_id = null) {
    if (!url) return null;
    assert(/^https:\/\/cf\.shopee\.co\.id\/file\/[\w-]+$/.test(url));
    const name = url.split("/").pop();
    const original = out + "originals/" + name + ".webp";
    assert(existsSync(original));
    const path = m.private ? null : "/produk/" + name + ".webp";
    rows.images.push({
      product_id: id,
      variant_id: variation_id,
      role,
      position,
      url,
      path,
      source_file: "originals/" + name,
    });
    if (path && !copied.has(path)) {
      copyFileSync(original, "public" + path);
      copied.add(path);
    }
    return path;
  }
  const cover = await image(cover_image, "cover");
  const gallery = [];
  for (const [index, url] of images.entries())
    gallery.push(await image(url, "gallery", index));
  const variants = {};
  for (const v of variations) {
    const { variation_id, variation_image, ...data } = v;
    const match = m.variants.find((x) => x.id === variation_id);
    assert(match && !rows.variants.some((x) => x.id === variation_id));
    assert(
      Number.isSafeInteger(v.price) &&
        v.price >= 0 &&
        Number.isSafeInteger(v.stock) &&
        v.stock >= 0,
    );
    rows.variants.push({
      id: variation_id,
      product_id: id,
      label: match.label,
      sort_order: m.variants.indexOf(match),
      available: +(v.stock > 0),
      ...data,
    });
    variants[variation_id] = {
      image: await image(variation_image, "variation", 0, variation_id),
      weight: v.weight_gram,
      days: v.days_to_ship.configured_days,
      min: v.min_purchase_qty || 1,
      max: v.max_purchase_qty,
    };
  }
  if (!m.private) {
    const thumb = "/produk/" + id + "-thumb.webp";
    await sharp("public" + cover)
      .resize({ width: 480, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile("public" + thumb);
    details[id] = { group, description, cover, thumb, gallery, variants };
  }
}
assert.equal(rows.products.length, source.metadata.total_products);
assert.equal(rows.variants.length, source.metadata.total_variations);
assert.equal(rows.products.length, master.length);
assert.equal(
  rows.variants.filter((v) => !v.available).length,
  source.metadata.out_of_stock_variations,
);
writeFileSync(out + "yora-mysql.json", JSON.stringify(rows, null, 2));
writeFileSync("src/data/productDetails.json", JSON.stringify(details, null, 2));
console.log(
  rows.products.length,
  rows.variants.length,
  rows.images.length,
  copied.size,
  Object.keys(details).length,
);
