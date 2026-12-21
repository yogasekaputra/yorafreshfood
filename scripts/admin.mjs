import { createServer } from "node:http";
import { execFileSync } from "node:child_process";
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const host = "127.0.0.1:4322";
const run = (...args) =>
  execFileSync(process.execPath, ["scripts/database.mjs", ...args]);
run();
createServer(async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'; form-action 'self'",
  );
  if (req.headers.host === host && req.url === "/yora.svg")
    return res
      .writeHead(200, { "Content-Type": "image/svg+xml" })
      .end(readFileSync("public/yora.svg"));
  if (req.headers.host !== host) return res.writeHead(403).end();
  if (req.method === "GET" && ["/admin.css", "/admin.js"].includes(req.url)) {
    res.setHeader(
      "Content-Type",
      req.url.endsWith(".css") ? "text/css" : "text/javascript",
    );
    return res.end(readFileSync("scripts" + req.url));
  }
  if (req.method === "GET" && req.url === "/")
    return res
      .writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
      .end(readFileSync("scripts/admin.html"));
  if (req.method === "GET" && req.url === "/data")
    return res
      .writeHead(200, { "Content-Type": "application/json" })
      .end(readFileSync("src/db.generated.json"));
  if (
    req.method === "GET" &&
    /^\/(media\/[a-f0-9]{64}|foto\/\d+)\.(png|jpe?g|webp)$/.test(req.url)
  ) {
    res.setHeader(
      "Content-Type",
      "image/" + req.url.split(".").pop().replace("jpg", "jpeg"),
    );
    try {
      return res.end(readFileSync("public" + req.url));
    } catch {
      return res.writeHead(404).end();
    }
  }
  if (
    req.method !== "POST" ||
    req.headers.origin !== "http://" + host ||
    req.headers["x-yora"] !== "admin"
  )
    return res.writeHead(403).end();
  try {
    const parts = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 15000000) return res.writeHead(413).end();
      parts.push(chunk);
    }
    const body = Buffer.concat(parts);
    if (/^\/photo\/\d+$/.test(req.url)) {
      const dir = mkdtempSync(join(tmpdir(), "yora-"));
      try {
        const file = join(dir, "upload");
        writeFileSync(file, body);
        run("photo", req.url.split("/")[2], file);
      } finally {
        rmSync(dir, { recursive: true, force: true });
      }
    } else if (req.url === "/update") {
      const { id, price, stock } = JSON.parse(body);
      run("update", String(id), String(price), String(stock));
    } else return res.writeHead(404).end();
    res.end("OK");
  } catch {
    res.writeHead(400).end();
  }
}).listen(4322, "127.0.0.1", () => console.log("http://" + host));
