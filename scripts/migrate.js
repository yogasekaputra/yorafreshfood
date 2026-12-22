import { DatabaseSync } from "node:sqlite";
import { initialize, pool, catalog } from "../server/database.js";
const db = pool(process.env);
try {
  await initialize(db, () => {
    const old = new DatabaseSync("storage/yora.sqlite", { readOnly: true });
    try {
      const products = old
        .prepare("SELECT * FROM products ORDER BY position")
        .all();
      for (const p of products)
        p.variants = old
          .prepare(
            "SELECT * FROM variants WHERE product_id=? ORDER BY position",
          )
          .all(p.id);
      return { products, photos: old.prepare("SELECT * FROM photos").all() };
    } finally {
      old.close();
    }
  });
  console.log((await catalog(db)).length, "produk publik");
} finally {
  await db.end();
}
