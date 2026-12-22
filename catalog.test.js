import test from "node:test";
import assert from "node:assert/strict";
import { publicProducts, master } from "./server/database.js";
import { buildCatalog } from "./src/catalog.js";
test("Produk privat tidak muncul dan foto varian didahulukan", () => {
  const product = {
    id: 42,
    photo: "/product",
    variants: [
      { id: 51, available: false },
      { id: 52, available: true, photo: "/variant" },
    ],
  };
  const data = publicProducts([product, { ...product, id: 99, private: true }]);
  assert.equal(data.length, 1);
  assert.deepEqual(
    data[0].variants.map((v) => v.photo),
    ["/variant", "/product"],
  );
});
test("Udang disatukan dengan opsi unik", () => {
  const items = buildCatalog(publicProducts(master())).filter(
    (p) => p.category === "Udang",
  );
  assert.equal(items.length, 1);
  const labels = items[0].variants.map((v) => v.label);
  assert.equal(new Set(labels).size, labels.length);
});
