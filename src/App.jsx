import { Menu, X } from "lucide-react";
import site from "./data/siteContent.json";
import { Marketplaces } from "./Marketplaces";
import stores from "./marketplaces.json";
import { Testimonials } from "./Testimonials";
import { buildCatalog } from "./catalog";
import { price } from "./store";
import { useRef, useState } from "react";
import { wa } from "./store";
import { Card, Catalog, Photo } from "./CatalogView";
export function App({ catalogPage, products }) {
  products = [...products].sort(
    (a, b) => Number(b.variants[0].available) - Number(a.variants[0].available),
  );
  const catalog = buildCatalog(products);
  const [open, setOpen] = useState(false);
  return (
    <>
      <header>
        <div className="wrap mast tw-flex tw-items-center tw-justify-between tw-flex-wrap">
          <a className="brand" href="/">
            <img
              src="/yora-logo.webp"
              alt="Yora Fresh Food"
              width="80"
              height="80"
            />
          </a>
          <nav
            className={open ? "open" : ""}
            onClick={() => setOpen(false)}
            id="nav"
          >
            {site.navigation.map(([url, label]) => (
              <a
                key={url}
                href={url}
                aria-current={
                  url === (catalogPage ? "/katalog/" : "/") ? "page" : void 0
                }
              >
                {label}
              </a>
            ))}
          </nav>
          <a className="btn" href={wa()}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M4 17a10 10 0 1 1 3 3L2 22Z" />
              <path d="M8 7q0 8 9 10l1-3-3-1-1 1-4-4 1-1-1-3Z" />
            </svg>
            WhatsApp
          </a>
          <button
            id="menu"
            aria-controls="nav"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {" "}
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      <main className="tw-min-w-0">
        {catalogPage ? (
          <Catalog catalog={catalog} />
        ) : (
          <Home catalog={catalog} products={products} />
        )}
      </main>
      <footer>
        <Marketplaces />
        <div className="wrap">
          <b>Yora Fresh Food · Sejak 2024</b>
          <a href="https://www.google.com/maps/search/?api=1&query=Yora+Fresh+Food+Metland+Cikarang">
            Metland Cikarang →
          </a>
          <a href={wa()}>+62 878-8748-5747</a>
        </div>
      </footer>
    </>
  );
}
const segments = [
  [
    "UMKM",
    "Untuk dimsum atau nasi goreng, mulai dari udang dan cumi. Tanyakan jumlah pembelian minimum sesuai produksi harian.",
  ],
  [
    "Katering",
    "Sebutkan jumlah porsi dan tanggal acara agar kami bisa membantu memilih ukuran ikan dan jadwal pengiriman.",
  ],
  [
    "Retail",
    "Diskusikan pilihan kemasan, kebutuhan stok toko, dan harga khusus reseller.",
  ],
  [
    "Restoran",
    "Tentukan ukuran udang, potongan salmon, serta frekuensi pengiriman untuk dapur Anda.",
  ],
];
function Home({ catalog, products }) {
  const rail = useRef(null);
  function slide(direction) {
    const el = rail.current;
    if (!el || !el.firstElementChild) return;
    const end = el.scrollWidth - el.clientWidth;
    const step = el.firstElementChild.clientWidth + 18;
    el.scrollTo({
      left:
        direction > 0 && el.scrollLeft >= end - 2
          ? 0
          : direction < 0 && el.scrollLeft < 2
            ? end
            : el.scrollLeft + direction * step,
      behavior: "smooth",
    });
  }
  const picks = catalog.filter(
    (p) =>
      p.variants.some((v) => v.available) &&
      [
        "Udang",
        "Salmon Portion 1 kg",
        "Nila Fillet Marinasi",
        "Cumi Besar",
        "Baby Gurita",
        "Kakap Merah",
        "Aneka Potongan Ayam",
        "Tuna Fillet Portion",
      ].includes(p.title),
  );
  return (
    <>
      <div className="ocean">
        <section className="wrap hero">
          <div>
            <span className="eyebrow">
              Metland Cikarang &nbsp; / &nbsp; Sejak 2024
            </span>
            <h1>
              Seafood untuk
              <br />
              <em>rumah & usaha.</em>
            </h1>
            <p>
              Dari udang vaname hingga salmon fillet, pesan eceran atau grosir
              dari Cikarang untuk wilayah Jabodetabek.
            </p>
            <div className="actions">
              <a className="btn" href="/katalog/">
                Lihat katalog →
              </a>
              <a href={wa()}>Tanya harga grosir ↗</a>
            </div>
          </div>
          <figure>
            <Photo
              hero
              src={
                products.find((p) => p.title === "Salmon Portion 1 kg")
                  ?.variants[0].photo
              }
              title="Salmon Portion 1 kg"
            />
          </figure>
        </section>
      </div>
      <div className="strip">
        <div className="wrap">
          {[
            [catalog.length, "Produk"],
            [new Set(catalog.map((p) => p.category)).size, "Kategori"],
            [
              catalog.reduce(
                (n, p) => n + p.variants.filter((v) => v.available).length,
                0,
              ),
              "Varian tersedia",
            ],
            ["2024", "Tahun berdiri"],
          ].map(([value, label], i) => (
            <div key={label}>
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              >
                <path
                  d={
                    [
                      "M16 1V31M3 8L29 24M3 24L29 8M11 4L16 9L21 4M11 28L16 23L21 28M3 14L9 12L8 6M24 26L23 20L29 18M3 18L9 20L8 26M24 6L23 12L29 14",
                      "M3 9L16 2L29 9V23L16 30L3 23ZM3 9L16 16L29 9M16 16V30M10 6L23 13V19",
                      "M5 24H2V6H20V24H11M20 12H26L31 19V24H28M20 24H22M5 24a3 3 0 1 0 6 0a3 3 0 1 0-6 0M22 24a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
                      "M3 4H17L30 17L17 30L3 16ZM8 10a2 2 0 1 0 4 0a2 2 0 1 0-4 0",
                    ][i]
                  }
                />
              </svg>
              <div>
                <strong>{value}</strong>
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className="wrap split" id="tentang">
        <div>
          <span className="eyebrow">Tentang Yora</span>
          <h2>Dari Cikarang ke dapur Anda.</h2>
        </div>
        <div>
          <p>
            Sejak 2024, Yora Fresh Food melayani pembelian eceran dan grosir
            dari Metland Cikarang. Kami membeli bahan segar lalu membekukannya
            untuk menjaga kualitas.
          </p>
          <p>
            Pesanan dikemas dalam wadah atau kantong ziplock dengan ice gel.
            Pilihan pengiriman meliputi GoSend, GrabExpress, Lalamove, bus, dan
            Paxel sesuai tujuan.
          </p>
          <a
            className="btn"
            href={wa("Saya ingin tahu lebih lanjut tentang produk Yora.")}
          >
            Hubungi kami →
          </a>
        </div>
      </section>
      <section id="bisnis" className="wrap services">
        <h2>Pasokan untuk usaha Anda</h2>
        <p>
          Pilih jenis usaha untuk membicarakan produk, jumlah pesanan, dan
          jadwal kirim dengan tim Yora.
        </p>
        <div>
          {segments.map(([name, desc]) => (
            <a
              key={name}
              href={wa("Saya ingin menanyakan pasokan untuk " + name + ".")}
            >
              <h3>{name} ↗</h3>
              <p>{desc}</p>
            </a>
          ))}
        </div>
      </section>
      <section className="featured">
        <div className="wrap">
          <h2>Pilihan produk Yora</h2>
          <div ref={rail} className="cards rail">
            {picks.map((p) => (
              <Card key={p.id} p={p} hidden={false} />
            ))}
          </div>
          <div className="controls">
            <button aria-label="Sebelumnya" onClick={() => slide(-1)}>
              ←
            </button>
            <a href="/katalog/">Lihat semua produk</a>
            <button aria-label="Berikutnya" onClick={() => slide(1)}>
              →
            </button>
          </div>
        </div>
      </section>
      <Testimonials />
      <section className="wrap split" id="pesan">
        <div>
          <span className="eyebrow">Cara pesan</span>
          <h2>Pesan lewat WhatsApp</h2>
          <a
            href={wa(
              "Saya ingin memesan produk. Boleh dibantu cek stok dan ongkir?",
            )}
          >
            Mulai percakapan ↗
          </a>
        </div>
        <div>
          {[
            [
              "Bagaimana cara memesan?",
              "Pilih produk, ukuran, dan berat di katalog. Ketuk “Tanya grosir” atau “Tanya stok” untuk membuka WhatsApp, lalu tambahkan jumlah pesanan dan kecamatan tujuan agar kami bisa mengecek stok dan ongkir.",
            ],
            [
              "Apakah bisa dikirim hari ini?",
              "Pengiriman instan dan same day tersedia sesuai area dan jadwal kurir. Konfirmasikan waktu pengiriman sebelum memesan.",
            ],
            [
              "Bagaimana produk dikemas?",
              "Kami menggunakan wadah atau kantong ziplock dengan ice gel agar produk tetap dingin selama perjalanan.",
            ],
            [
              "Berapa minimal pembelian grosir?",
              "Kirim nama produk dan jumlah yang Anda perlukan. Tim Yora akan menginformasikan minimum pembelian dan harga untuk pesanan Anda.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="wrap call">
        <h2>Butuh pasokan rutin?</h2>
        <p>
          Kirim daftar produk, jumlah, dan lokasi pengiriman untuk mendapatkan
          penawaran grosir.
        </p>
        <a className="btn" href={wa()}>
          Minta penawaran
        </a>
        <a href={stores.Shopee}>Belanja di Shopee ↗</a>
      </section>
      <section className="wrap discover">
        <span className="eyebrow">Katalog Yora</span>
        <div className="sectionhead">
          <h2>Pilih kategori</h2>
          <a href="/katalog/">Semua produk →</a>
        </div>
        <div className="departments">
          {Array.from(new Set(catalog.map((p) => p.category))).map(
            (category) => {
              const items = catalog.filter((p) => p.category === category);
              const prices = items.flatMap((p) =>
                p.variants.filter((v) => v.available).map((v) => v.price),
              );
              return (
                <a
                  key={category}
                  href={"/katalog/?kategori=" + encodeURIComponent(category)}
                >
                  <small>{items.length} produk</small>
                  <h3>{category}</h3>
                  <span>
                    {prices.length
                      ? "Mulai " + price(Math.min(...prices))
                      : "Stok habis"}
                  </span>
                </a>
              );
            },
          )}
          <a href={wa()}>
            <small>Untuk usaha</small>
            <h3>Harga grosir</h3>
            <span>Hubungi Yora ↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
