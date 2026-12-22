import { fishListing } from "./fishProducts";
import { categories } from "./productGroups";
import { useState, useEffect } from "react";
import { Grid } from "./Shop";
export function Catalog({ items, open }) {
  const [query, setQuery] = useState(""),
    [group, setGroup] = useState("Semua");
  const groups = ["Semua", ...categories];
  const rank = (p) =>
    groups.includes(p.group) ? groups.indexOf(p.group) : groups.length;
  const sortedItems = [...items].sort((a, b) => rank(a) - rank(b));
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const key =
      Number(q.get("produk")) === fishListing
        ? "Ikan Fillet & Potong"
        : q.get("kategori");
    if (categories.includes(key)) setGroup(key);
    else if (key) setQuery(key);
  }, []);
  return (
    <section id="katalog" className="py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-navy tracking-tight">
              Katalog produk
            </h1>
            <p className="mt-2 text-muted">
              Pilih produk dan ukuran kemasan untuk ditambahkan ke pesanan.
            </p>
          </div>
          <div className="relative flex-1 max-w-md">
            <svg
              className="w-5 h-5 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
              />
            </svg>
            <input
              id="search-input"
              aria-label="Cari produk"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              placeholder="Cari produk atau varian"
              className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-navy placeholder-muted focus:outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/20 transition-all"
            />
          </div>
        </div>
        <div
          className="flex flex-wrap gap-2 mb-5"
          role="group"
          aria-label="Kategori produk"
        >
          {groups.map((g) => (
            <button
              key={g}
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={
                "px-4 py-2 rounded-xl text-sm font-semibold transition-colors " +
                (group === g
                  ? "bg-navy text-white"
                  : "bg-aqua-soft text-navy hover:bg-aqua/30")
              }
            >
              {g}
            </button>
          ))}
        </div>
        <Grid products={sortedItems} group={group} query={query} open={open} />
      </div>
    </section>
  );
}
