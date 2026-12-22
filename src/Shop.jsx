import { Carousel } from "./Carousel";
import { useEffect, useState, useRef } from "react";
import {
  X,
  ChevronRight,
  Plus,
  Minus,
  Trash2,
  ChevronDown,
} from "lucide-react";
import { price, wa } from "./store";

const primary =
  "rounded-xl bg-coral hover:bg-coral-hover text-white font-semibold text-sm px-5 py-3 transition-colors";
const secondary =
  "rounded-xl bg-aqua-soft hover:bg-aqua/30 font-semibold text-navy text-sm px-4 py-3";
const field =
  "w-full rounded-xl border border-gray-200 bg-slate-50 p-3 text-sm mt-1";
export function prepare(products) {
  return products.map((p) => {
    const variants = [...p.variants].sort((a, b) => a.price - b.price);
    return {
      ...p,
      variants,
      cover: p.photo || p.cover || variants[0].photo,
      thumb: p.photo?.startsWith("/media/")
        ? p.photo
        : p.thumb || variants[0].photo,
    };
  });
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
      [p.title, p.category, p.original, ...p.variants.map((v) => v.label)]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const cards = items.slice(0, limit).map((p) => {
    const v = p.variants[0];
    return (
      <button
        key={p.id}
        data-product={p.id}
        onClick={() => open(p)}
        className="flex flex-col text-left group bg-white rounded-2xl border border-aqua-soft hover:border-aqua overflow-hidden transition-shadow hover:shadow-lg"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-aqua-soft">
          {p.thumb && (
            <img
              loading="lazy"
              src={p.thumb}
              alt={p.title}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
          )}
        </div>
        <div className="flex flex-col p-4 sm:p-5 gap-2 flex-1 w-full">
          <strong className="text-navy leading-snug">{p.title}</strong>
          <div className="mt-auto pt-2 flex justify-between items-end gap-2">
            <div>
              {p.variants.length > 1 && (
                <span className="block text-xs text-muted">Mulai dari</span>
              )}
              <strong className="text-coral text-lg">{price(v.price)}</strong>
            </div>
            <span className="rounded-xl p-3 bg-aqua-soft text-navy group-hover:bg-navy group-hover:text-white">
              <ChevronRight size={18} />
            </span>
          </div>
        </div>
      </button>
    );
  });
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
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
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
function Modal({ title, close, children, drawer = false }) {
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
          : "rounded-3xl max-w-[94vw] w-[850px] max-h-[92dvh]"
      }
    >
      <div className="p-5 sm:p-7 space-y-5 min-h-full">
        <div className="flex justify-between items-center gap-3">
          <h2 className="font-extrabold text-xl">{title}</h2>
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
    <Modal title={p.title} close={close}>
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="min-w-0">
          {photo && (
            <img
              className="rounded-2xl w-full aspect-square object-contain bg-aqua-soft max-h-[42vh]"
              src={preview || photo}
              alt={p.title}
            />
          )}
          {photos.length > 1 && (
            <div className="flex gap-2 overflow-auto py-3">
              {photos.map((src, i) => (
                <button
                  key={src}
                  aria-label={"Foto " + (i + 1)}
                  onClick={() => setPreview(src)}
                  className={
                    "rounded-lg border-2 shrink-0 overflow-hidden " +
                    ((preview || photo) === src
                      ? "border-coral"
                      : "border-transparent")
                  }
                >
                  <img
                    className="w-14 h-14 object-contain"
                    src={src}
                    alt=""
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="space-y-4 min-w-0">
          <strong className="text-2xl text-coral">
            {price(variant.price)}
          </strong>
          <p className="text-muted text-sm leading-relaxed whitespace-pre-line break-words max-h-48 overflow-auto">
            {p.description || p.original}
          </p>
          <label className="block font-semibold text-sm">
            Varian
            <select
              className={field}
              value={variant.id}
              onChange={(e) => {
                setVariant(p.variants.find((v) => v.id === +e.target.value));
                setPreview("");
                change(1);
              }}
            >
              {p.variants.map((v) => (
                <option value={v.id} key={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
          </label>
          <p className="text-sm">
            {variant.weight > 0 && (
              <span className="block mb-1">
                Berat pengiriman {variant.weight} g
              </span>
            )}
            Ketersediaan dikonfirmasi admin melalui WhatsApp.
          </p>
          <Qty qty={qty} change={change} />
          <button
            className={primary + " w-full"}
            onClick={() => add({ ...variant, title: p.title, photo, qty })}
          >
            Tambah ke keranjang
          </button>
        </div>
      </div>
    </Modal>
  );
}
function OrderItems({ cart, setCart }) {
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
            <p className="text-sm text-muted">{v.label}</p>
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
        Admin akan mengonfirmasi ketersediaan produk, ongkir, dan total melalui
        WhatsApp.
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
          " / " +
          v.label +
          " x" +
          v.qty +
          " = " +
          price(v.qty * v.price),
      ),
      "Subtotal " + price(total),
      "Nama: " + data.get("name"),
      "Alamat: " + data.get("address"),
      "Catatan: " + (data.get("note") || "-"),
      "Mohon konfirmasi ketersediaan produk, ongkir, dan total pesanan.",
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
              <OrderItems cart={cart} setCart={setCart} />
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
              Alamat pengiriman
              <textarea
                name="address"
                onChange={(e) =>
                  e.target.setCustomValidity(
                    e.target.value.trim() ? "" : "Isi alamat",
                  )
                }
                className={field}
                required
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
            Ubah alamat
          </button>
          <button
            className="text-sm underline"
            onClick={() => {
              setCart([]);
              setOrder(null);
              form.current.reset();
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
      "Tidak. Pilih varian dan jumlah produk, lalu masukkan ke keranjang. Isi alamat dan kirim ringkasan pesanan melalui WhatsApp.",
    ],
    [
      "Wilayah mana yang dilayani?",
      "Kami melayani Bekasi, Cikarang, Tambun, Cibitung, dan sekitarnya. Hubungi admin untuk memeriksa jangkauan dan ongkir.",
    ],

    [
      "Bagaimana cara membayar?",
      "Setelah stok dan ongkir dikonfirmasi, admin mengirimkan total dan petunjuk pembayaran melalui WhatsApp.",
    ],
  ].map(([q, a]) => (
    <details key={q} className="border-b border-slate-200 group">
      <summary className="flex items-center justify-between gap-4 py-4 cursor-pointer font-semibold text-navy">
        {q}
        <ChevronDown className="group-open:rotate-180 shrink-0" />
      </summary>
      <p className="pb-5 text-body text-sm leading-relaxed">{a}</p>
    </details>
  ));
}
