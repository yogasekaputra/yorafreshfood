import site from "./data/siteContent.json";
export const price = (n) => "Rp" + n.toLocaleString("id-ID");
export const wa = (
  message = "Saya ingin meminta penawaran harga grosir untuk usaha saya.",
) =>
  "https://wa.me/" +
  site.whatsapp +
  "?text=" +
  encodeURIComponent("Halo " + site.brand + ", " + message);
