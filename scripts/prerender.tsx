import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import { App } from "../src/App";
for (const page of ["", "katalog/"]) {
  const path = "dist/" + page + "index.html";
  const html = readFileSync(path, "utf8");
  const content = renderToString(<App catalogPage={!!page} />);
  writeFileSync(
    path,
    html
      .replace(
        "<head>",
        "<head><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'\">",
      )
      .replace("</div>", () => content + "</div>"),
  );
}

// Publish only the media referenced by the current public export.
import { products } from "../src/store";
for (const file of ["laut.svg", "yora.svg", "_headers", ".htaccess"])
  copyFileSync("public/" + file, "dist/" + file);
const photos = new Set(
  products.flatMap((p) => [p.photo, ...p.variants.map((v) => v.photo)]),
);
for (const path of photos) {
  if (!path) continue;
  if (!/^\/(media\/[a-f0-9]{64}|foto\/\d+)\.(png|jpe?g|webp)$/.test(path))
    throw Error("Invalid public image path");
  mkdirSync("dist/" + path.split("/")[1], { recursive: true });
  copyFileSync("public" + path, "dist" + path);
}
