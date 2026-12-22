import { readFileSync, writeFileSync, copyFileSync, mkdirSync } from "node:fs";
import { render } from "../dist-ssr/render.js";
import { publicProducts, master } from "../server/database.js";
const details = JSON.parse(
  readFileSync("src/data/productDetails.json", "utf8"),
);
const feedback = JSON.parse(readFileSync("src/data/reviews.json", "utf8"));
const products = publicProducts(master()).map((p) => {
  const d = details[p.id];
  return {
    ...p,
    ...d,
    photo: d.cover,
    variants: p.variants.map(({ stock, available, ...v }) => ({
      ...v,
      ...d.variants[v.id],
      photo: d.variants[v.id].image || d.cover,
    })),
  };
});
for (const path of ["", "katalog/"]) {
  const file = "dist/" + path + "index.html";
  const template = readFileSync(file, "utf8").replace(
    "<head>",
    `<head><meta http-equiv="Content-Security-Policy" content="default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'">`,
  );
  writeFileSync("dist-ssr/" + (path ? "catalog" : "home") + ".html", template);
  writeFileSync(
    file,
    render(template, products, !!path, path ? null : feedback),
  );
}
for (const file of [
  "yora-logo.webp",
  "yora-icon.png",
  "laut.svg",
  "yora.svg",
  "_headers",
  ".htaccess",
])
  copyFileSync("public/" + file, "dist/" + file);
import { cpSync } from "node:fs";
cpSync("public/produk", "dist/produk", { recursive: true });
