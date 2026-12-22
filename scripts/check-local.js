import assert from "node:assert/strict";
const site = new URL(process.env.APP_ORIGIN);
assert.equal(site.hostname, "127.0.0.1");
for (const path of ["/", "/katalog/", "/api/catalog", "/api/testimonials"]) {
  const res = await fetch(new URL(path, site));
  assert.equal(res.status, 200, path);
  assert.doesNotMatch(
    await res.text(),
    /"(stock|available|order_number|buyer)"\s*:/,
  );
}
for (const path of ["/admin", "/api/data", "/api/update"]) {
  const res = await fetch(new URL(path, site), {
    method: path === "/api/update" ? "POST" : "GET",
  });
  assert.equal(res.status, 404, path);
}
console.log("Public routes OK");
