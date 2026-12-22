import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import sharp from "sharp";
const raw = "storage/import/originals/";
const products = JSON.parse(readFileSync(process.argv[2], "utf8")).products;
const urls = [
  ...new Set(
    products
      .flatMap((p) => [
        p.cover_image,
        ...p.images,
        ...p.variations.map((v) => v.variation_image),
      ])
      .filter(Boolean),
  ),
];
mkdirSync(raw, { recursive: true });
async function worker() {
  while (urls.length) {
    const url = urls.shift();
    if (!/^https:\/\/cf\.shopee\.co\.id\/file\/[\w-]+$/.test(url))
      throw Error("URL tidak didukung");
    const path = raw + url.split("/").pop();
    try {
      if (!existsSync(path))
        await promisify(execFile)("curl.exe", [
          "-fsS",
          "--retry",
          "2",
          "--max-time",
          "25",
          url,
          "-o",
          path,
        ]);
      if (!existsSync(path + ".webp"))
        await sharp(path)
          .resize({ width: 960, withoutEnlargement: true })
          .webp({ quality: 85 })
          .toFile(path + ".webp");
    } catch (e) {
      console.error(url, e.message.slice(-75));
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
