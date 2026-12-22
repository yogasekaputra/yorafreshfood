import { splitFish } from "./fishProducts";
import { ProductInfo } from "./ProductInfo";
import { productGroup } from "./productGroups";
import sales from "./data/shopeeSales.json";
import ratings from "./data/shopeeRatings.json";
import { Carousel } from "./Carousel";
import { useEffect, useState, useRef } from "react";
import { X, Star, Plus, Minus, Trash2 } from "lucide-react";
import { price, wa } from "./store";

function ShopeeStats({ item, compact = false }) {
  const id = item.listingId || item.id;
  const sold = sales[id],
    rating = ratings[id];
  return (
    <span
      className={
        compact
          ? "food-stats"
          : "flex items-center flex-wrap gap-2 text-xs text-muted"
      }
    >
      <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-1.5 py-1 text-amber-900">
        <Star
          aria-hidden="true"
          size={14}
          className="text-amber-500"
          fill="currentColor"
        />
        <span className="sr-only">Rating </span>
        {rating?.toFixed(1) ?? "\u2014"}
      </span>
      <span>
        {sold == null
          ? "\u2014"
          : sold.toLocaleString("id-ID") + (sold >= 1000 ? "+" : "")}{" "}
        terjual
      </span>
      {!compact && <span aria-hidden="true">&bull;</span>}
      <span className={compact ? "sr-only" : "text-navy font-semibold"}>
        {item.listingId ? "Shopee (gabungan)" : "Shopee"}
      </span>
      {compact && item.listingId && (
        <span className="food-source">Gabungan</span>
      )}
    </span>
  );
}

const primary =
  "rounded-xl bg-coral hover:bg-coral-hover text-white font-semibold text-sm px-5 py-3 transition-colors";
const secondary =
  "rounded-xl bg-aqua-soft hover:bg-aqua/30 font-semibold text-navy text-sm px-4 py-3";
const field =
  "w-full rounded-xl border border-gray-200 bg-slate-50 p-3 text-sm mt-1";
export function prepare(products) {
  return products.flatMap(splitFish).map((p) => {
    const variants = [...p.variants].sort((a, b) => a.price - b.price);
    return {
      ...p,
      group: p.listingId ? "Ikan Fillet & Potong" : productGroup(p),
      variants,
      cover: p.photo || p.cover || variants[0].photo,
      thumb: p.photo?.startsWith("/media/")
        ? p.photo
        : p.thumb || variants[0].photo,
    };
  });
}
function ProductCard({ item, open }) {
  const from = item.variants[0];
  return (
    <button
      type="button"
      data-product={item.id}
      className="food-card"
      onClick={() => open(item)}
    >
      <img loading="lazy" src={item.cover || item.thumb} alt="" />
      <span className="food-info">
        <span className="food-title" title={item.title}>
          {item.bestSeller && (
            <span className="food-badge">
              <Star size={11} fill="currentColor" aria-hidden="true" />
              Best Seller
            </span>
          )}
          {item.title}
        </span>
        <span className="food-price">
          {item.variants.at(-1).price > from.price && (
            <span className="sr-only">Mulai dari </span>
          )}
          {price(from.price)}
        </span>
        <ShopeeStats item={item} compact />
      </span>
    </button>
  );
}
export function Grid({
  products,
  group = "Semua",
  query = "",
  open,
  featured = false,
}) {
  const [limit, setLimit] = useState(12);
  useEffect(() => setLimit(12), [group, query]);
  const items = products.filter(
    (p) =>
      (group === "Semua" || p.group === group) &&
      [
        p.title,
        p.group,
        p.category,
        p.original,
        ...p.variants.map((v) => v.label),
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const cards = items
    .slice(0, limit)
    .map((p) => <ProductCard key={p.id} item={p} open={open} />);
  if (featured)
    return (
      <Carousel id="product-grid" label="Produk" delay={4300}>
        {cards}
      </Carousel>
    );
  return (
    <>
      {!featured && (
        <p role="status" className="text-sm text-muted mb-4">
          {items.length
            ? items.length + " produk"
            : "Produk tidak ditemukan. Coba kata kunci lain."}
        </p>
      )}
      <div
        id="product-grid"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
      >
        {cards}
      </div>
      {limit < items.length && (
        <div className="mt-8">
          <button className={secondary} onClick={() => setLimit(limit + 12)}>
            Lihat lebih banyak ({items.length - limit})
          </button>
        </div>
      )}
    </>
  );
}
function Modal({ title, close, children, drawer = false, product = false }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className={
        drawer
          ? "ml-auto mr-0 my-0 max-h-none h-dvh max-w-full w-[440px]"
          : product
            ? "rounded-3xl max-w-[94vw] w-[960px] max-h-[92dvh] shadow-xl"
            : "rounded-3xl max-w-[94vw] w-[850px] max-h-[92dvh]"
      }
    >
      <div className={product ? "relative" : "p-5 sm:p-7 space-y-5 min-h-full"}>
        <div
          className={
            product
              ? "absolute top-3 right-3 z-10"
              : "flex justify-between items-center gap-3"
          }
        >
          {!product && <h2 className="font-extrabold text-xl">{title}</h2>}
          <button
            aria-label="Tutup"
            className="bg-aqua-soft p-2 rounded-full"
            onClick={close}
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Qty({ qty, change }) {
  return (
    <div className="inline-flex items-center rounded-xl border border-gray-200 text-sm">
      <button
        aria-label="Kurangi"
        disabled={qty <= 1}
        className="p-3"
        onClick={() => change(qty - 1)}
      >
        <Minus size={16} />
      </button>
      <strong>{qty}</strong>
      <button
        aria-label="Tambah"

        className="p-3"
        onClick={() => change(qty + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
export function Product({ item: p, add, close }) {
  const [variant, setVariant] = useState(p.variants[0]),
    [preview, setPreview] = useState(""),
    [qty, change] = useState(1);

  const photo = variant.photo || variant.image || p.cover;
  const photos = [
    ...new Set(
      [
        p.cover,
        ...(p.gallery || []),
        ...p.variants.flatMap((v) => [v.photo, v.image]),
      ].filter(Boolean),
    ),
  ];
  return (
    <Modal product title={p.title} close={close}>
      <div className="grid md:grid-cols-[5fr_7fr]">
        <div className="min-w-0 bg-slate-50 p-4 md:p-5 md:border-r border-aqua-soft">
          {photo && (
            <img
              className="rounded-2xl w-full aspect-square object-contain bg-aqua-soft max-h-[32vh] md:max-h-[50vh]"
              src={preview || photo}
              alt={p.title}
            />
          )}
          {photos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] pt-3 pb-1">
              {photos.map((src, i) => (
                <button
                  key={src}
                  aria-label={"Foto " + (i + 1)}
                  onClick={() => setPreview(src)}
                  className={
                    "rounded-lg border-2 shrink-0 overflow-hidden w-14 md:w-[23%] aspect-square " +
                    ((preview || photo) === src
                      ? "border-coral"
                      : "border-transparent")
                  }
                >
                  <img
                    className="w-full h-full object-contain"
                    src={src}
                    alt=""
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="min-w-0 flex flex-col p-4 md:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 md:pr-10">
            <div className="flex-1 min-w-40">
              <p className="text-xs font-bold uppercase text-teal-700 mb-1">
                Kategori {p.group}
              </p>
              <h2 className="font-extrabold text-xl sm:text-2xl leading-tight">
                {p.title}
              </h2>
            </div>
            <div className="text-right">
              <strong className="text-2xl font-extrabold text-coral">
                {price(variant.price)}
              </strong>
              {variant.label !== p.title && variant.label !== "Standar" && (
                <p className="text-sm text-muted">/ {variant.label}</p>
              )}
            </div>
          </div>
          <div className="mt-2">
            <ShopeeStats item={p} />
          </div>
          <ProductInfo item={p} variant={variant} />
          {p.variants.length > 1 && (
            <fieldset className="mb-5">
              <legend className="font-bold text-sm mb-2">Pilih Varian</legend>
              <div className="grid grid-cols-2 gap-2">
                {p.variants.map((v) => (
                  <button
                    key={v.id}
                    aria-pressed={v.id === variant.id}
                    className={
                      "text-left p-3 text-sm font-bold rounded-xl border-2 " +
                      (variant.id === v.id
                        ? "bg-aqua-soft border-navy"
                        : "border-slate-200 hover:border-coral")
                    }
                    onClick={() => {
                      setVariant(v);
                      setPreview("");
                      change(1);
                    }}
                  >
                    {v.label}
                    <span className="block text-xs text-muted font-normal mt-1">
                      {p.id === 29978044232
                        ? v.weight === 500
                          ? "\u00b145\u201350 ekor"
                          : "\u00b190\u2013100 ekor"
                        : price(v.price)}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}
          <div className="mt-auto pt-3 border-t border-aqua-soft flex gap-2 sm:gap-3">
            <Qty qty={qty} change={change} />
            <button
              className={primary + " flex-1 !px-2"}
              onClick={() => add({ ...variant, title: p.title, photo, qty })}
            >
              + Tambah ke Keranjang
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
function OrderItems({ cart, setCart, pickup = false }) {
  const total = cart.reduce((n, v) => n + v.qty * v.price, 0);
  return (
    <>
      {cart.map((v) => (
        <div key={v.id} className="flex gap-3 border-b pb-4">
          <img
            src={v.photo}
            alt=""
            className="w-16 h-16 rounded-xl object-contain"
          />
          <div className="flex-1">
            <strong>{v.title}</strong>
            {v.label !== v.title && (
              <p className="text-sm text-muted">{v.label}</p>
            )}
            <p className="font-bold text-coral my-2">
              {price(v.price * v.qty)}
            </p>
            <Qty
              qty={v.qty}

              change={(qty) =>
                setCart(cart.map((x) => (x.id === v.id ? { ...x, qty } : x)))
              }
            />
          </div>
          <button
            aria-label="Hapus produk"
            onClick={() => setCart(cart.filter((x) => x.id !== v.id))}
          >
            <Trash2 size={19} />
          </button>
        </div>
      ))}
      <p className="flex justify-between font-bold">
        Subtotal <span>{price(total)}</span>
      </p>
      <p className="text-sm text-muted">
        Admin akan mengonfirmasi ketersediaan produk,{" "}
        {pickup ? "waktu pengambilan" : "ongkir"}, dan total melalui WhatsApp.
      </p>
    </>
  );
}
export function Cart({ cart, setCart, close }) {
  return (
    <Modal drawer title="Keranjang belanja" close={close}>
      {cart.length ? (
        <>
          <OrderItems cart={cart} setCart={setCart} />
          <a
            className={primary + " block text-center"}
            href="/katalog/#pesanan"
            onClick={close}
          >
            Lanjut ke pengiriman
          </a>
          <button className={secondary + " w-full"} onClick={close}>
            Lanjut belanja
          </button>
        </>
      ) : (
        <>
          <p>Keranjang masih kosong.</p>
          <a
            className={primary + " inline-block"}
            href="/katalog/"
            onClick={close}
          >
            Lihat katalog
          </a>
        </>
      )}
    </Modal>
  );
}
export function OrderForm({ cart, setCart }) {
  const form = useRef(null);
  const [shipping, setShipping] = useState("");
  const pickup = shipping === "Ambil sendiri";
  const [order, setOrder] = useState(null),
    [copied, setCopied] = useState(false);
  const total = cart.reduce((n, v) => n + v.qty * v.price, 0);
  function checkout(e) {
    e.preventDefault();
    if (!cart.length) return;
    setCopied(false);
    const data = new FormData(e.currentTarget);
    const id =
      "YRF-" +
      new Date().toISOString().slice(0, 10).replaceAll("-", "") +
      "-" +
      crypto.randomUUID().slice(0, 6).toUpperCase();
    const text = [
      id,
      ...cart.map(
        (v) =>
          v.title +
          (v.label === v.title ? "" : " / " + v.label) +
          " x" +
          v.qty +
          " = " +
          price(v.qty * v.price),
      ),
      "Subtotal " + price(total),
      "Nama: " + data.get("name"),
      "Nomor HP: " + data.get("phone").trim(),
      "Pengiriman: " + shipping,
      ...(pickup ? [] : ["Alamat: " + data.get("address").trim()]),
      "Catatan: " + (data.get("note") || "-"),
      pickup
        ? "Mohon konfirmasi ketersediaan produk, waktu pengambilan, dan total pesanan."
        : "Mohon konfirmasi ketersediaan produk, ongkir, dan total pesanan.",
    ].join("\n");
    setOrder({ text, id });
  }
  return (
    <section id="pesanan" className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
          Kirim pesanan
        </h2>
        <p className="section-description">
          Periksa jumlah pesanan sebelum mengirimnya ke admin melalui WhatsApp.
        </p>
        <div className="grid md:grid-cols-2 gap-8 md:gap-14">
          <div className="space-y-5 min-w-0">
            {cart.length ? (
              <OrderItems cart={cart} setCart={setCart} pickup={pickup} />
            ) : (
              <p className="text-muted">
                Pilih produk dan tambahkan ke keranjang sebelum mengirim
                pesanan.
              </p>
            )}
            <a
              className="inline-block font-semibold text-navy underline underline-offset-4"
              href="#katalog"
            >
              {cart.length ? "Tambah produk" : "Pilih produk"}
            </a>
          </div>
          <form
            ref={form}
            id="order-form"
            className="space-y-4"
            onSubmit={checkout}
          >
            <label className="block">
              Nama lengkap
              <input name="name" className={field} pattern=".*\S.*" required />
            </label>
            <label className="block">
              Nomor HP
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="Contoh 081234567890"
                className={field}
                required
                onChange={({ target }) => {
                  const number = target.value.replace(/[\s()-]/g, "");
                  target.setCustomValidity(
                    !target.value || /^(?:0|\+?62)8\d{8,11}$/.test(number)
                      ? ""
                      : "Masukkan nomor HP Indonesia, misalnya 081234567890.",
                  );
                }}
              />
            </label>
            <label className="block">
              Jasa pengiriman
              <select
                name="shipping"
                required
                value={shipping}
                onChange={(e) => setShipping(e.target.value)}
                className={field}
              >
                <option value="" disabled>
                  Pilih jasa pengiriman
                </option>
                {[
                  "Gojek",
                  "Shopee SPX",
                  "Grab",
                  "Paxel",
                  "Ambil sendiri",
                  "Lalamove",
                ].map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
            </label>
            <label className={pickup ? "hidden" : "block"}>
              Alamat pengiriman
              <textarea
                name="address"
                disabled={pickup}
                onChange={(e) =>
                  e.target.setCustomValidity(
                    e.target.value.trim() ? "" : "Isi alamat",
                  )
                }
                className={field}
                required={!pickup}
              />
            </label>
            <label className="block">
              Catatan (opsional)
              <textarea name="note" className={field} />
            </label>
            <button disabled={!cart.length} className={primary + " w-full"}>
              Periksa pesanan
            </button>
          </form>
        </div>
      </div>
      {order && (
        <Modal title="Ringkasan pesanan" close={() => setOrder(null)}>
          <p className="whitespace-pre-wrap break-words text-sm bg-aqua-soft p-4 rounded-xl">
            {order.text}
          </p>
          <button
            className={secondary}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(order.id);
                setCopied(true);
              } catch {
                window.prompt("Salin nomor pesanan", order.id);
              }
            }}
          >
            {copied ? "Tersalin" : "Salin nomor pesanan"}
          </button>
          <a
            href={wa(order.text)}
            target="_blank"
            rel="noopener noreferrer"
            className={primary + " block text-center"}
          >
            Kirim melalui WhatsApp
          </a>
          <button
            className={secondary + " w-full"}
            onClick={() => setOrder(null)}
          >
            Ubah data pesanan
          </button>
          <button
            className="text-sm underline"
            onClick={() => {
              setCart([]);
              setOrder(null);
              form.current.reset();
              setShipping("");
            }}
          >
            Mulai pesanan baru
          </button>
        </Modal>
      )}
    </section>
  );
}
export function Faq() {
  return [
    [
      "Apakah saya perlu akun untuk memesan?",
      "Tidak. Pilih varian dan jumlah produk, lalu masukkan ke keranjang. Pilih pengiriman atau ambil sendiri, lalu kirim ringkasan pesanan melalui WhatsApp.",
    ],
    [
      "Wilayah mana yang dilayani?",
      "Kami melayani Bekasi, Cikarang, Tambun, Cibitung, dan sekitarnya. Hubungi admin untuk memeriksa jangkauan dan ongkir.",
    ],

    [
      "Bagaimana cara memilih kurir?",
      "Di formulir pesanan, pilih Gojek, Shopee SPX, Grab, Paxel, atau Lalamove. Admin akan memastikan jangkauan dan biayanya.",
    ],
    [
      "Apakah pesanan bisa diambil sendiri?",
      "Bisa. Pilih Ambil sendiri saat mengisi pesanan, lalu sepakati waktu pengambilan di Metland Cikarang dengan admin.",
    ],
    [
      "Bagaimana cara membayar?",
      "Setelah stok dan ongkir dikonfirmasi, admin mengirimkan total dan petunjuk pembayaran melalui WhatsApp.",
    ],
  ].map(([q, a], index) => (
    <details
      key={q}
      open={index === 0}
      name="faq"
      className="border-b border-slate-200 group"
    >
      <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer font-bold text-navy">
        {q}
        <Plus
          size={19}
          className="group-open:rotate-45 shrink-0 transition-transform"
        />
      </summary>
      <p className="pb-5 text-body leading-relaxed">{a}</p>
    </details>
  ));
}
