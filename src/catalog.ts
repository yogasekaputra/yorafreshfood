import { products } from "./store";

type Product = (typeof products)[number];
type Variant = Product["variants"][number];
export type Choice = Variant & {
  kind?: string;
  size?: string;
  weight?: string;
};
const sizes = [
  ["Kecil", "90-100"],
  ["Sedang", "60-80"],
  ["Besar", "50-60"],
  ["Semi Jumbo", "40-50"],
  ["Jumbo", "30-40"],
  ["Super Jumbo", "25-30"],
];

function shrimpChoice(product: Product, variant: Variant): Choice {
  const label = variant.label.toLowerCase();
  const kind = product.title.includes("Api-api")
    ? "Api-api"
    : product.title.includes("Laut")
      ? "Laut"
      : "Vaname";
  const weight = /500\s*g/.test(label) ? "500 g" : "1 kg";
  const match =
    sizes.find(([, range]) => label.includes(range)) ??
    sizes.findLast(([name]) => label.includes(name.toLowerCase())) ??
    sizes.find(([, range]) => product.original.includes(range));
  if (!match && kind !== "Api-api")
    throw Error("Ukuran belum dipetakan: " + variant.id);
  const size = match
    ? match[0] + (kind === "Vaname" ? " " + match[1].replace("-", "–") : "")
    : "Standar";
  return {
    ...variant,
    kind,
    size,
    weight,
    label: [kind, size, weight].join(" · "),
  };
}

const sources = products.filter((p) => p.category === "Udang");
const unique = new Map<string, Choice>();
for (const p of sources) {
  for (const variant of p.variants) {
    const v = shrimpChoice(p, variant);
    const old = unique.get(v.label);
    if (
      !old ||
      (v.available && !old.available) ||
      (v.available === old.available && v.price < old.price)
    )
      unique.set(v.label, v);
  }
}
const variants = [...unique.values()].sort(
  (a, b) =>
    Number(!a.available) - Number(!b.available) ||
    Number(a.kind !== "Vaname") - Number(b.kind !== "Vaname") ||
    sizes.findIndex(([name]) => a.size!.startsWith(name)) -
      sizes.findIndex(([name]) => b.size!.startsWith(name)) ||
    b.weight!.localeCompare(a.weight!),
);
const shrimp = {
  ...sources.find((p) => p.id === 27978044411)!,
  title: "Udang",
  original: sources.map((p) => p.original).join(" "),
  variants,
};
export const catalog = [
  shrimp,
  ...products.filter((p) => p.category !== "Udang"),
];
