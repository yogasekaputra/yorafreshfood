import { articles, articleTemplate } from "./article.js";
import { testimonials } from "./public-data.js";
import { createServer } from "node:http";
import express from "express";
import compression from "compression";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pool, catalog } from "./database.js";
const env = process.env;
for (const key of ["DB_NAME", "DB_USER", "DB_PASSWORD", "APP_ORIGIN"])
  if (!env[key]) throw Error(key + " wajib diisi");
const site = new URL(env.APP_ORIGIN);
const local =
  env.NODE_ENV !== "production" &&
  site.hostname === "127.0.0.1" &&
  site.protocol === "http:";
if (!local && site.protocol !== "https:")
  throw Error("APP_ORIGIN harus menggunakan HTTPS");
const db = pool(env);
await db.query("SELECT stock FROM variants LIMIT 1");
await testimonials(db);
const main = express();
main.disable("x-powered-by");
main.use(compression());
main.use((req, res, next) => {
  res.set({
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-store",
    "Content-Security-Policy":
      "default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:" +
      (dev ? "; connect-src 'self' ws://" + site.host : ""),
  });
  next();
});
main.get("/yora.svg", (req, res) => res.sendFile(resolve("public/yora.svg")));
main.get(/^\/media\/([a-f0-9]{64}\.(?:png|jpg|webp))$/, async (req, res) => {
  const [rows] = await db.execute(
    "SELECT f.content FROM photos f LEFT JOIN variants v ON f.target=v.id JOIN products p ON p.id=COALESCE(v.product_id,f.target) WHERE p.hidden=0 AND f.filename=? LIMIT 1",
    [req.params[0]],
  );
  if (!rows.length) return res.sendStatus(404);
  res.type(req.params[0].split(".").pop()).send(rows[0].content);
});
main.get(/^\/foto\/(\d+)\.(png|jpe?g|webp)$/, async (req, res) => {
  const [rows] = await db.execute(
    "SELECT id FROM products WHERE hidden=0 AND id=?",
    [req.params[0]],
  );
  if (!rows.length) return res.sendStatus(404);
  res.sendFile(resolve("public/foto", req.params[0] + "." + req.params[1]));
});
for (const file of ["yora-logo.webp", "yora-icon.png"])
  main.get("/" + file, (req, res) => res.sendFile(resolve("public", file)));
main.use("/produk", express.static("dist/produk", { maxAge: "7d" }));
main.get("/api/testimonials", async (req, res) =>
  res.json(await testimonials(db)),
);
main.get("/api/catalog", async (req, res) => res.json(await catalog(db)));
main.get(["/katalog", "/blog"], (req, res, next) =>
  !req.path.endsWith("/") ? res.redirect(req.path + "/") : next(),
);
main.get("/blog/:slug", async (req, res, next) => {
  if (req.params.slug === "index.html") return next();
  const post = articles.get(req.params.slug);
  if (!post) return res.sendStatus(404);
  if (!req.path.endsWith("/"))
    return res.redirect(301, "/blog/" + post.slug + "/");
  res.locals.post = post;
  next();
});
const dev = local && process.argv.includes("--dev");
const http = createServer();
if (dev) {
  const vite = await import("vite").then((v) =>
    v.createServer({
      configFile: false,
      esbuild: { jsx: "automatic" },
      server: {
        fs: {
          allow: ["src", "node_modules"],
          deny: ["**/master.json", "**/.env*", "**/storage/**", "**/.git/**"],
        },
        middlewareMode: true,
        hmr: {
          server: http,
          host: site.hostname,
          clientPort: Number(site.port),
        },
        watch: { ignored: ["**/storage/**"] },
      },
      appType: "custom",
    }),
  );
  main.get("/blog/:slug/", async (req, res, next) => {
    if (!res.locals.post) return next();
    res.send(
      await vite.transformIndexHtml(
        req.path,
        articleTemplate(
          readFileSync("blog/index.html", "utf8"),
          res.locals.post,
        ),
      ),
    );
  });
  main.get(["/", "/katalog/", "/blog/"], async (req, res) =>
    res.send(
      await vite.transformIndexHtml(
        req.path,
        readFileSync("." + req.path + "index.html", "utf8"),
      ),
    ),
  );
  main.use(vite.middlewares);
} else {
  const { render } = await import("../dist-ssr/render.js");
  main.get("/blog/:slug/", async (req, res, next) => {
    if (!res.locals.post) return next();
    res.send(
      render(
        articleTemplate(
          readFileSync("dist-ssr/blog.html", "utf8"),
          res.locals.post,
        ),
        await catalog(db),
        false,
        await testimonials(db),
      ),
    );
  });
  main.get(
    [
      "/",
      "/index.html",
      "/katalog/",
      "/katalog/index.html",
      "/blog/",
      "/blog/index.html",
    ],
    async (req, res) => {
      const page = req.path.startsWith("/katalog");
      res.send(
        render(
          readFileSync(
            "dist-ssr/" +
              (req.path.startsWith("/blog")
                ? "blog"
                : page
                  ? "catalog"
                  : "home") +
              ".html",
            "utf8",
          ),
          await catalog(db),
          page,
          await testimonials(db),
        ),
      );
    },
  );
  main.use("/assets", express.static("dist/assets"));
  main.get("/laut.svg", (req, res) => res.sendFile(resolve("dist/laut.svg")));
}

main.use((err, req, res, next) => {
  console.error(err.code || err.name);
  res.sendStatus(err.status || 500);
});
http.on("request", (req, res) => {
  if (req.headers.host?.toLowerCase() !== site.host) {
    res.writeHead(403);
    return res.end();
  }
  main(req, res);
});
const port = Number(local ? site.port : env.PORT || 3000);
http.listen(port, local ? "127.0.0.1" : "0.0.0.0", () =>
  console.log("Yora", port),
);
