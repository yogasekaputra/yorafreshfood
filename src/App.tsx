import { useState } from "react";
import { products, wa } from "./store";
import { Catalog, Photo } from "./Catalog";
export function App({ catalogPage }: { catalogPage: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="wrap">
        <a className="brand" href="/">
          YORA<small>FRESH FOOD</small>
        </a>
        <nav
          className={open ? "open" : ""}
          onClick={() => setOpen(false)}
          id="nav"
        >
          {[
            ["/", "Beranda"],
            ["/katalog/", "Katalog"],
            ["/#bisnis", "Solusi Bisnis"],
            ["/#tentang", "Tentang Kami"],
          ].map(([url, label]) => (
            <a
              key={url}
              href={url}
              aria-current={
                url === (catalogPage ? "/katalog/" : "/") ? "page" : undefined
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
          ☰
        </button>
      </header>
      <main>{catalogPage ? <Catalog /> : <Home />}</main>
      <footer>
        <div className="wrap">
          <b>Yora Fresh Food · 2024</b>
          <a href="https://www.google.com/maps/search/?api=1&query=Yora+Fresh+Food+Metland+Cikarang">
            Metland Cikarang →
          </a>
          <a href={wa()}>+62 878-8748-5747</a>
          <a href="https://shopee.co.id/yorafreshfood">Shopee →</a>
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

function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <span className="eyebrow">
            Metland Cikarang &nbsp; / &nbsp; Sejak 2024
          </span>
          <h1>
            Seafood pilihan
            <br />
            untuk{" "}
            <em>
              bisnis
              <br />
              Anda.
            </em>
          </h1>
          <p>
            Pasokan seafood dan frozen food untuk UMKM, katering, retail, dan
            restoran di seluruh Jabodetabek.
          </p>
          <div className="actions">
            <a className="btn" href={wa()}>
              Minta Penawaran →
            </a>
            <a href="/katalog/">Lihat Katalog →</a>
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
          <span className="stamp">
            YORA
            <br />✳<br />
            FRESH FOOD
          </span>
        </figure>
      </section>
      <div className="strip">
        <div className="wrap">
          {[
            "Dibekukan saat segar",
            "Kemasan dengan ice gel",
            "Kirim ke Jabodetabek",
            "Harga khusus reseller",
          ].map((label, i) => (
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
              {label}
            </div>
          ))}
        </div>
      </div>
      <section className="wrap split" id="bisnis">
        <div>
          <span className="eyebrow">Solusi bisnis</span>
          <h2>Apa kebutuhan dapur Anda?</h2>
        </div>
        <div>
          {segments.map(([name, desc], i) => (
            <details key={name} name="business" open={i === 0}>
              <summary>{name}</summary>
              <p>{desc}</p>
              <a href={wa("Saya ingin menanyakan pasokan untuk " + name + ".")}>
                Diskusikan kebutuhan →
              </a>
            </details>
          ))}
        </div>
      </section>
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
          <a href="/katalog/">Jelajahi produk →</a>
        </div>
      </section>
    </>
  );
}
