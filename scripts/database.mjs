import { DatabaseSync } from "node:sqlite";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

mkdirSync("storage", { recursive: true });
const db = new DatabaseSync("storage/yora.sqlite");
db.exec(`
 PRAGMA foreign_keys=ON;
 CREATE TABLE IF NOT EXISTS products(
 id INTEGER PRIMARY KEY, title TEXT NOT NULL, original TEXT NOT NULL,
 category TEXT NOT NULL, private INTEGER NOT NULL CHECK(private IN (0,1)), position INTEGER NOT NULL
 ) STRICT;
 CREATE TABLE IF NOT EXISTS variants(
 id INTEGER PRIMARY KEY, product_id INTEGER NOT NULL REFERENCES products(id),
 label TEXT NOT NULL, price INTEGER NOT NULL CHECK(price>=0),
 available INTEGER NOT NULL CHECK(available IN (0,1)), position INTEGER NOT NULL
 ) STRICT;
 CREATE INDEX IF NOT EXISTS by_product ON variants(product_id,position);
 CREATE TABLE IF NOT EXISTS photos(
 target INTEGER PRIMARY KEY, product_id INTEGER NOT NULL REFERENCES products(id),
 extension TEXT NOT NULL CHECK(extension IN ('png','jpg','webp')), content BLOB NOT NULL
 ) STRICT;
`);
const [action = "build", id, value, stock] = process.argv.slice(2);
db.exec("BEGIN IMMEDIATE");
try {
  if (!db.prepare("SELECT 1 FROM products LIMIT 1").get()) {
    const product = db.prepare("INSERT INTO products VALUES(?,?,?,?,?,?)");
    const variant = db.prepare("INSERT INTO variants VALUES(?,?,?,?,?,?)");
    JSON.parse(readFileSync("src/master.json", "utf8")).forEach((p, i) => {
      product.run(p.id, p.title, p.original, p.category, +p.private, i);
      p.variants.forEach((v, j) =>
        variant.run(v.id, p.id, v.label, v.price, +v.available, j),
      );
    });
  }
  if (action === "update") {
    if (
      !Number.isSafeInteger(Number(value)) ||
      !/^\d+$/.test(value) ||
      !["0", "1"].includes(stock) ||
      !db
        .prepare("UPDATE variants SET price=?,available=? WHERE id=?")
        .run(Number(value), Number(stock), Number(id)).changes
    )
      throw Error("Gunakan update ID_VARIAN HARGA 0|1");
  } else if (action === "photo") {
    const target = Number(id);
    const p = db
      .prepare(
        "SELECT id FROM products WHERE id=? UNION SELECT product_id FROM variants WHERE id=?",
      )
      .get(target, target);
    if (!p) throw Error("ID tidak ditemukan");
    const data = readFileSync(value);
    const hex = data.subarray(0, 12).toString("hex");
    const ext = hex.startsWith("89504e470d0a1a0a")
      ? "png"
      : hex.startsWith("ffd8ff")
        ? "jpg"
        : /^52494646.{8}57454250/.test(hex)
          ? "webp"
          : null;
    if (!ext) throw Error("Gunakan PNG, JPEG atau WebP");
    db.prepare("INSERT OR REPLACE INTO photos VALUES(?,?,?,?)").run(
      target,
      p.id,
      ext,
      data,
    );
  } else if (action !== "build") throw Error("Perintah tidak dikenal");
  db.exec("COMMIT");
} catch (e) {
  db.exec("ROLLBACK");
  throw e;
}

const photos = new Map();
mkdirSync("public/media", { recursive: true });
for (const row of db
  .prepare(
    "SELECT f.* FROM photos f JOIN products p ON p.id=f.product_id WHERE p.private=0",
  )
  .iterate()) {
  const name =
    createHash("sha256").update(row.content).digest("hex") +
    "." +
    row.extension;
  writeFileSync("public/media/" + name, row.content);
  photos.set(row.target, "/media/" + name);
}
for (const { id } of db
  .prepare("SELECT id FROM products WHERE private=0")
  .all()) {
  const local = ["webp", "jpg", "jpeg", "png"]
    .map((ext) => "/foto/" + id + "." + ext)
    .find((path) => existsSync("public" + path));
  if (local && !photos.has(id)) photos.set(id, local);
}
const variants = db.prepare(
  "SELECT id,label,price,available FROM variants WHERE product_id=? ORDER BY available DESC,position",
);
const data = db
  .prepare(
    "SELECT id,title,original,category FROM products WHERE private=0 ORDER BY position",
  )
  .all()
  .map((p) => ({
    ...p,
    photo: photos.get(p.id) ?? "",
    variants: variants
      .all(p.id)
      .map((v) => ({
        ...v,
        available: !!v.available,
        photo: photos.get(v.id) ?? photos.get(p.id) ?? "",
      })),
  }));
writeFileSync("src/db.generated.json", JSON.stringify(data));
console.log(data.length, "produk publik,", photos.size, "foto");
db.close();
