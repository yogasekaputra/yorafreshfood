import { useState, useRef, useEffect } from "react";
import { catalog, type Choice } from "./catalog";
import { price, wa } from "./store";

type Product = (typeof catalog)[number];
const status = (v: Choice) => (v.available ? "Tersedia" : "Habis");

export function Photo({
  src,
  title,
  hero = false,
}: {
  src?: string;
  title: string;
  hero?: boolean;
}) {
  if (!src && !hero) return null;
  return (
    <div className={"photo " + (src ? "ready" : "missing")}>
      {src && <img src={src} alt={title} loading={hero ? "eager" : "lazy"} />}
    </div>
  );
}

function Picker({
  product,
  initial,
  apply,
  close,
}: {
  product: Product;
  initial: Choice;
  apply: (v: Choice) => void;
  close: () => void;
}) {
  const [active, setActive] = useState(initial);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const choices: Choice[] = product.variants;
  function group(
    title: string,
    key: "kind" | "size" | "weight" | "id",
    items: Choice[],
  ) {
    return (
      <fieldset>
        <legend>{title}</legend>
        {Array.from(new Set(items.map((v) => v[key]))).map((value) => {
          const matches = items.filter((v) => v[key] === value);
          const first = matches[0];
          const choose = () =>
            setActive(
              matches.find(
                (v) => v.size === active.size && v.weight === active.weight,
              ) ??
                matches.find((v) => v.weight === active.weight) ??
                first,
            );
          return (
            <button
              key={value}
              aria-pressed={active[key] === value}
              onClick={choose}
            >
              {key === "id" ? first.label : value}
              {(key === "id" || key === "weight") && (
                <small>
                  {price(first.price)}
                  {!first.available && " · Habis"}
                </small>
              )}
            </button>
          );
        })}
      </fieldset>
    );
  }
  const types = choices.filter((v) => v.kind === active.kind);
  return (
    <dialog
      ref={ref}
      id="variants"
      onClose={close}
      aria-labelledby="product-name"
    >
      <form method="dialog">
        <button aria-label="Tutup">×</button>
      </form>
      <span className="eyebrow">Pilih varian</span>
      <h2 id="product-name">{product.title}</h2>
      <div className="selection" aria-live="polite">
        <strong>{price(active.price)}</strong>
        <span>{status(active)}</span>
      </div>
      <div id="options">
        {active.kind ? (
          <>
            {group("Jenis", "kind", choices)}
            {group("Ukuran", "size", types)}
            {group(
              "Berat",
              "weight",
              types.filter((v) => v.size === active.size),
            )}
          </>
        ) : (
          group("Varian dan harga", "id", choices)
        )}
      </div>
      <button
        className="btn"
        id="apply"
        onClick={() => {
          apply(active);
          ref.current?.close();
        }}
      >
        Terapkan pilihan
      </button>
    </dialog>
  );
}

export function Card({ p, hidden }: { p: Product; hidden: boolean }) {
  const [variant, setVariant] = useState<Choice>(p.variants[0]);
  const [open, setOpen] = useState(false);
  const inquiry = wa(
    "Mohon info " +
      (variant.available ? "harga grosir " : "stok ") +
      p.title +
      " (" +
      variant.label +
      ").",
  );
  return (
    <article hidden={hidden} data-id={p.id}>
      <Photo src={variant.photo} title={p.title} />
      <div className="meta">
        <span>{p.category}</span>
        <small data-stock={status(variant)}>{status(variant)}</small>
      </div>
      <h2>{p.title}</h2>
      <b aria-live="polite">{price(variant.price)}</b>
      {p.variants.length > 1 ? (
        <button
          className="picker"
          aria-haspopup="dialog"
          aria-label={"Pilih varian " + p.title}
          onClick={() => setOpen(true)}
        >
          <span>{variant.label}</span>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path
              d="m3 6 5 5 5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
          </svg>
        </button>
      ) : (
        <span className="fixed">
          {variant.label === "Standar" ? "Satu varian" : variant.label}
        </span>
      )}
      <div className="offer">
        <a href={inquiry}>
          {variant.available ? "Tanya grosir" : "Tanya stok"} →
        </a>
      </div>
      {open && (
        <Picker
          product={p}
          initial={variant}
          apply={setVariant}
          close={() => setOpen(false)}
        />
      )}
    </article>
  );
}
const categories = Array.from(new Set(catalog.map((p) => p.category)));
const keywords = catalog.map((p) =>
  [p.title, p.original, ...p.variants.map((v) => v.label)]
    .join(" ")
    .toLowerCase(),
);
export function Catalog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  useEffect(() => {
    const value = new URLSearchParams(location.search).get("kategori");
    if (value && categories.includes(value)) setCategory(value);
  }, []);
  const input = useRef<HTMLInputElement>(null);
  const visible = catalog.map(
    (p, i) =>
      (!category || category === p.category) &&
      keywords[i].includes(search.trim().toLowerCase()),
  );
  const count = visible.filter(Boolean).length;
  return (
    <section className="wrap catalog">
      <span className="eyebrow">Yora Fresh Food</span>
      <h1>Katalog produk</h1>
      <p>
        Harga retail sesuai varian. Konfirmasi stok dan harga grosir melalui
        WhatsApp.
      </p>
      <div className="filters">
        <input
          ref={input}
          type="search"
          aria-label="Cari produk"
          placeholder="Cari udang, salmon, atau fillet…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          aria-label="Kategori"
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Semua kategori</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <p id="count" role="status">
        {count} produk
      </p>
      {!count && (
        <div id="empty">
          Produk tidak ditemukan.{" "}
          <button
            onClick={() => {
              setCategory("");
              setSearch("");
              input.current?.focus();
            }}
          >
            Hapus filter
          </button>
        </div>
      )}
      <div className="cards">
        {catalog.map((p, i) => (
          <Card key={p.id} p={p} hidden={!visible[i]} />
        ))}
      </div>
    </section>
  );
}
