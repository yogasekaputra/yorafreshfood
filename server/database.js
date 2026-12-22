import mysql from "mysql2/promise";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
export function pool(env) {
  return mysql.createPool({
    serverPublicKey: env.DB_PUBLIC_KEY
      ? readFileSync(env.DB_PUBLIC_KEY, "utf8")
      : undefined,
    host: env.DB_HOST,
    port: Number(env.DB_PORT || 3306),
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    connectionLimit: 5,
  });
}
export const master = () => JSON.parse(readFileSync("src/master.json", "utf8"));
export function publicProducts(products) {
  return products
    .filter((p) => !p.private)
    .map(({ id, title, category, original, variants, photo }) => {
      const local = ["webp", "png", "jpg", "jpeg"]
        .map((ext) => "/foto/" + id + "." + ext)
        .find((path) => existsSync("public" + path));
      photo = photo || local || "";
      return {
        id,
        title,
        original,
        category,
        photo,
        variants: variants
          .map((v) => ({
            id: v.id,
            label: v.label,
            price: v.price,
            stock: v.stock,
            available: !!v.available,
            photo: v.photo || photo,
          }))
          .sort((a, b) => b.available - a.available),
      };
    });
}
export async function initialize(
  db,
  source = () => ({ products: master(), photos: [] }),
) {
  await db.query(
    "CREATE TABLE IF NOT EXISTS products(id BIGINT PRIMARY KEY,title TEXT NOT NULL,original TEXT NOT NULL,category VARCHAR(255) NOT NULL,hidden BOOLEAN NOT NULL,sort_order INT NOT NULL)",
  );
  await db.query(
    "CREATE TABLE IF NOT EXISTS variants(id BIGINT PRIMARY KEY,product_id BIGINT NOT NULL,label TEXT NOT NULL,price BIGINT UNSIGNED NOT NULL,available BOOLEAN NOT NULL,sort_order INT NOT NULL,FOREIGN KEY(product_id) REFERENCES products(id))",
  );
  await db.query(
    "CREATE TABLE IF NOT EXISTS photos(target BIGINT PRIMARY KEY,filename VARCHAR(80) NOT NULL,content LONGBLOB NOT NULL,INDEX(filename))",
  );
  const c = await db.getConnection();
  try {
    await c.beginTransaction();
    const [rows] = await c.query("SELECT id FROM products LIMIT 1 FOR UPDATE");
    if (!rows.length) {
      const { products, photos } = await source();
      await c.query("INSERT INTO products VALUES ?", [
        products.map((p, i) => [
          p.id,
          p.title,
          p.original,
          p.category,
          !!p.private,
          i,
        ]),
      ]);
      await c.query("INSERT INTO variants VALUES ?", [
        products.flatMap((p) =>
          p.variants.map((v, i) => [
            v.id,
            p.id,
            v.label,
            v.price,
            !!v.available,
            i,
          ]),
        ),
      ]);
      for (const f of photos)
        await savePhoto(c, f.target, Buffer.from(f.content));
    } else if (process.argv.includes("--import-sqlite"))
      throw Error("Database tujuan sudah terisi");
    await c.commit();
  } catch (e) {
    await c.rollback();
    throw e;
  } finally {
    c.release();
  }
}
export { catalog } from "./public-data.js";
export async function savePhoto(db, id, body) {
  const hex = body.subarray(0, 12).toString("hex");
  const ext = hex.startsWith("89504e470d0a1a0a")
    ? "png"
    : hex.startsWith("ffd8ff")
      ? "jpg"
      : /^52494646.{8}57454250/.test(hex)
        ? "webp"
        : null;
  if (!ext) return false;
  const name = createHash("sha256").update(body).digest("hex") + "." + ext;
  await db.execute(
    "INSERT INTO photos VALUES(?,?,?) ON DUPLICATE KEY UPDATE filename=?,content=?",
    [id, name, body, name, body],
  );
  return true;
}
