import { Benefits } from "./Benefits";
import { ChevronDown } from "lucide-react";
import { Catalog } from "./CatalogPage";
import sales from "./data/shopeeSales.json";
import { Reviews } from "./Reviews";
import { useState, useEffect } from "react";
import { Grid, Cart, OrderForm, Product, Faq, prepare } from "./Shop";
import { wa } from "./store";
import stores from "./marketplaces.json";
function contact(event) {
  event.preventDefault();
  const fields = event.currentTarget.elements;
  const value = (k) => fields.namedItem("sender-" + k).value.trim();
  location.assign(
    wa(
      "Saya " +
        value("name") +
        " (" +
        value("phone") +
        "). " +
        value("message"),
    ),
  );
}
export function Home({ products, feedback, catalogPage }) {
  const navigation = (
    <>
      <a href="/" aria-current={!catalogPage ? "page" : undefined}>
        Beranda
      </a>
      <a href="/katalog/" aria-current={catalogPage ? "page" : undefined}>
        Katalog
      </a>
      <a href="/#tentang-kami">Tentang Kami</a>
    </>
  );
  const [menu, setMenu] = useState(false),
    [selected, setSelected] = useState(null),
    [cartOpen, setCartOpen] = useState(false),
    [cart, setCart] = useState([]);
  useEffect(() => {
    if (!catalogPage && location.hash === "#katalog") {
      location.replace("/katalog/");
      return;
    }
    const target = {
      tentang: "tentang-kami",
      bisnis: "hubungi-kami",
      pesan: "tanya-jawab",
    }[location.hash.slice(1)];
    if (target) document.getElementById(target)?.scrollIntoView();
  }, []);
  const items = prepare(products);
  const best = items
    .filter((p) => sales[p.id])
    .sort((a, b) => sales[b.id] - sales[a.id])
    .slice(0, 10);
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    const id = Number(new URLSearchParams(location.search).get("produk"));
    if (catalogPage && id) setSelected(items.find((p) => p.id === id) || null);
    try {
      const saved = JSON.parse(sessionStorage.getItem("yoraCart") || "[]");
      const restoredItems = [];
      for (const p of items)
        for (const v of p.variants) {
          const qty = saved.find((x) => x.id === v.id)?.qty;
          if (Number.isSafeInteger(qty) && qty > 0)
            restoredItems.push({
              ...v,
              title: p.title,
              photo: v.photo || p.cover,
              qty,
            });
        }
      setCart(restoredItems);
    } catch {}
    setRestored(true);
  }, []);
  useEffect(() => {
    if (restored)
      try {
        sessionStorage.setItem(
          "yoraCart",
          JSON.stringify(cart.map(({ id, qty }) => ({ id, qty }))),
        );
      } catch {}
  }, [cart, restored]);
  const count = cart.reduce((n, v) => n + v.qty, 0);
  function goToDetail(p) {
    location.assign("/katalog/?produk=" + p.id);
  }
  function closeProduct() {
    setSelected(null);
    if (new URLSearchParams(location.search).has("produk"))
      history.replaceState(null, "", "/katalog/");
  }
  function add(v) {
    setCart((old) =>
      old.some((x) => x.id === v.id)
        ? old.map((x) => (x.id === v.id ? { ...x, qty: x.qty + v.qty } : x))
        : [...old, v],
    );
    closeProduct();
    setCartOpen(true);
  }
  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="/" className="shrink-0">
              <img
                src="/yora-logo.webp"
                alt="Yora Fresh Food"
                width="80"
                height="80"
              />
            </a>

            <nav className="hidden md:flex gap-8 font-semibold text-sm text-navy ml-10 mr-auto">
              {navigation}
            </nav>

            <div className="flex items-center gap-3">
              <button
                id="open-cart-btn"
                onClick={() => setCartOpen(true)}
                type="button"
                className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-dark text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                aria-label="Buka Keranjang Belanja"
              >
                <svg
                  className="w-5 h-5 text-aqua"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span className="hidden sm:inline">Keranjang</span>
                <span
                  id="cart-badge"
                  className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-coral text-white text-[11px] font-bold"
                >
                  {count}
                </span>
              </button>

              <button
                id="mobile-menu-btn"
                aria-expanded={menu}
                onClick={() => setMenu(!menu)}
                type="button"
                className="md:hidden p-2.5 rounded-xl bg-aqua-soft text-navy hover:bg-aqua/30 transition-colors cursor-pointer"
                aria-label="Buka Menu Navigasi"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!menu}
          onClick={() => setMenu(false)}
          className="md:hidden bg-white border-t border-aqua-soft px-4 py-3 space-y-2 shadow-sm"
        >
          <nav className="grid gap-4 p-2 text-navy font-semibold">
            {navigation}
          </nav>
        </div>
      </header>
      <main>
        {catalogPage ? (
          <>
            <Catalog items={items} open={setSelected} />
            <OrderForm cart={cart} setCart={setCart} />
          </>
        ) : (
          <>
            <section id="beranda" className="bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
                <h1 className="max-w-4xl text-balance text-4xl sm:text-5xl font-extrabold text-navy tracking-tight leading-tight">
                  Hasil laut, daging sapi, dan ayam{" "}
                  <span className="text-coral whitespace-nowrap">
                    segar &amp; beku
                  </span>
                </h1>
                <p className="text-body mt-4 leading-relaxed">
                  Diantar dari Cikarang ke rumah dan usaha kuliner di wilayah
                  Bekasi.
                </p>
                <a
                  href="/katalog/"
                  className="inline-flex items-center gap-3 px-6 py-3 mt-6 rounded-xl bg-coral hover:bg-coral-hover text-white font-bold transition-colors"
                >
                  Lihat katalog <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </section>
            <Benefits />
            <section
              id="terlaris"
              className="pt-8 sm:pt-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            >
              <h2 className="text-2xl sm:text-3xl tracking-tight font-extrabold text-navy">
                Produk terlaris
              </h2>
              <p className="section-description">
                Sepuluh produk yang paling banyak dibeli pelanggan Yora di
                Shopee.
              </p>
              <Grid products={best} featured open={goToDetail} />
            </section>
            <Reviews products={items} feedback={feedback} open={goToDetail} />
            <div className="bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 grid lg:grid-cols-2 gap-10 lg:gap-16">
                <section id="tanya-jawab">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
                    Tanya jawab
                  </h2>
                  <p className="section-description">
                    Temukan informasi tentang cara memesan, pengiriman, dan
                    penyimpanan produk.
                  </p>
                  <div id="faq-container">
                    <Faq />
                  </div>
                </section>
                <section id="hubungi-kami" className="min-w-0">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
                    Hubungi kami
                  </h2>
                  <p className="section-description">
                    Chat dengan admin untuk memastikan stok, harga grosir, atau
                    jadwal antar.
                  </p>
                  <dl className="text-sm leading-6 space-y-3">
                    <div>
                      <dt className="text-navy font-bold">Jam layanan</dt>
                      <dd>
                        {feedback.store.operations.jam.replace(
                          " setiap hari",
                          "",
                        )}{" "}
                        WIB setiap hari
                      </dd>
                    </div>
                    <div>
                      <dt className="text-navy font-bold">
                        Batas pemesanan untuk pengiriman hari ini
                      </dt>
                      <dd>
                        Same Day pukul {feedback.store.operations.batasSameDay}{" "}
                        WIB dan Instant pukul{" "}
                        {feedback.store.operations.batasInstan} WIB, sesuai
                        ketersediaan kurir.
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-5">
                    <a
                      href={wa("Saya ingin bertanya tentang produk.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-navy hover:bg-navy-dark text-white font-semibold text-sm shadow-sm transition-colors"
                    >
                      <svg
                        className="w-5 h-5 text-aqua"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.08c-.24.68-1.42 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.15-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
                      </svg>
                      Chat via WhatsApp
                    </a>
                  </div>
                  <details className="group mt-5 border-t border-slate-200">
                    <summary className="flex cursor-pointer items-center justify-between py-4 font-semibold text-navy text-sm">
                      Tulis pertanyaan atau permintaan grosir{" "}
                      <ChevronDown
                        className="group-open:rotate-180"
                        size={18}
                      />
                    </summary>
                    <form
                      id="contact-form"
                      onSubmit={contact}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor="sender-name"
                            className="block text-sm font-semibold text-navy mb-1.5"
                          >
                            Nama Lengkap
                          </label>
                          <input
                            id="sender-name"
                            type="text"
                            required
                            placeholder="Masukkan nama Anda"
                            className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFB] border border-gray-200 text-sm text-navy focus:outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/20"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="sender-phone"
                            className="block text-sm font-semibold text-navy mb-1.5"
                          >
                            Nomor WhatsApp
                          </label>
                          <input
                            id="sender-phone"
                            type="tel"
                            required
                            placeholder="Contoh: 0812xxxxxxxx"
                            className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFB] border border-gray-200 text-sm text-navy focus:outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/20"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="sender-message"
                          className="block text-sm font-semibold text-navy mb-1.5"
                        >
                          Pesan
                        </label>
                        <textarea
                          id="sender-message"
                          rows="4"
                          required
                          placeholder="Contoh: Berapa harga 5 kg udang untuk hari Sabtu?"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFB] border border-gray-200 text-sm text-navy focus:outline-none focus:border-aqua focus:ring-2 focus:ring-aqua/20 resize-none"
                        ></textarea>
                      </div>
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-7 py-3 rounded-xl bg-coral hover:bg-coral-hover text-white font-semibold text-sm shadow-sm transition-colors cursor-pointer"
                      >
                        Lanjut ke WhatsApp
                      </button>
                    </form>
                  </details>
                </section>
              </div>
            </div>
            <section id="tentang-kami" className="bg-aqua-soft/70">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 grid md:grid-cols-3 gap-5">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-navy">
                    Tentang Yora
                  </h2>
                  <p className="mt-2 text-muted">
                    Bermula di Metland Cikarang pada 2024.
                  </p>
                </div>
                <div className="md:col-span-2 space-y-3 leading-relaxed text-body">
                  <p>
                    Yora Fresh Food memasok bahan pangan untuk keluarga,
                    katering, dan restoran. Kami menyiapkan pesanan eceran dan
                    grosir.
                  </p>
                  <p>
                    Produk beku disimpan pada suhu -18&deg;C sebelum dikemas
                    dengan gel pendingin untuk pengiriman.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      <footer className="bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex items-center justify-between gap-5 flex-wrap text-sm">
          <span>&copy; {new Date().getFullYear()} Yora Fresh Food</span>
          <nav className="flex flex-wrap gap-6" aria-label="Bantuan">
            {catalogPage && (
              <>
                <a href="/#tanya-jawab" className="hover:underline">
                  Tanya jawab
                </a>
                <a href="/#hubungi-kami" className="hover:underline">
                  Hubungi kami
                </a>
              </>
            )}
            <a
              href={stores.Shopee}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Toko Shopee &#8599;
            </a>
          </nav>
        </div>
      </footer>
      {selected && <Product item={selected} add={add} close={closeProduct} />}
      {cartOpen && (
        <Cart cart={cart} setCart={setCart} close={() => setCartOpen(false)} />
      )}
    </>
  );
}
