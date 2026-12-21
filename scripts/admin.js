const get = (s) => document.querySelector(s);
const prod = get("#prod"),
  variant = get("#variant"),
  price = get("#price"),
  stock = get("#stock"),
  file = get("#file"),
  scope = get("#scope");
let data;
const product = () => data[prod.selectedIndex],
  current = () => product().variants[variant.selectedIndex];
function preview() {
  file.value = "";
  const url = scope.selectedIndex ? current().photo : product().photo;
  if (url) get("img").src = url;
  else get("img").removeAttribute("src");
}
function show() {
  price.value = current().price;
  stock.checked = current().available;
  preview();
}
function choose(id) {
  variant.replaceChildren(
    ...product().variants.map((v) => new Option(v.label + " · " + v.id, v.id)),
  );
  if (id) variant.value = id;
  show();
}
async function load() {
  const p = prod.value,
    v = variant.value;
  data = await (await fetch("/data")).json();
  prod.replaceChildren(...data.map((p) => new Option(p.title, p.id)));
  if (p) prod.value = p;
  choose(v);
}
async function save(path, body) {
  const out = get("output");
  out.textContent = "Menyimpan…";
  try {
    const r = await fetch(path, {
      method: "POST",
      headers: { "X-Yora": "admin" },
      body,
    });
    if (!r.ok) throw Error();
    await load();
    out.textContent = "Tersimpan di database lokal.";
  } catch {
    out.textContent = "Gagal menyimpan. Periksa data dan koneksi lokal.";
  }
}
prod.onchange = () => choose();
variant.onchange = show;
scope.onchange = preview;
get("form").onsubmit = (e) => {
  e.preventDefault();
  save(
    "/update",
    JSON.stringify({
      id: variant.value,
      price: price.value,
      stock: +stock.checked,
    }),
  );
};
get("#save").onclick = () => {
  if (file.files.length)
    save(
      "/photo/" + (scope.selectedIndex ? variant.value : prod.value),
      file.files[0],
    );
  else get("output").textContent = "Pilih foto terlebih dahulu.";
};
await load();
