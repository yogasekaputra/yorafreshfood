import data from "./db.generated.json";
export const products = data.sort(
  (a, b) => Number(b.variants[0].available) - Number(a.variants[0].available),
);
export const price = (n: number) => "Rp" + n.toLocaleString("id-ID");
export const wa = (
  message = "Saya ingin meminta penawaran harga grosir untuk usaha saya.",
) =>
  "https://wa.me/6287887485747?text=" +
  encodeURIComponent("Halo Yora Fresh Food, " + message);
