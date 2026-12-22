export const fishListing = 47018420117;
export function splitFish(p) {
  if (p.id !== fishListing) return [p];
  return p.variants.map((v) => {
    const title = v.label
      .replace(/\b[a-z]/g, (c) => c.toUpperCase())
      .replace(/(\d)gr\b/i, "$1 g");
    const photo = v.photo || v.image || p.cover;
    return {
      ...p,
      id: v.id,
      listingId: p.id,
      title,
      original: v.label,
      photo,
      thumb: photo,
      cover: photo,
      gallery: [photo],
      description:
        title +
        " dari pilihan ikan potong bersih Yora. Konfirmasikan berat per kemasan dengan admin.",
      variants: [{ ...v, label: title }],
    };
  });
}
