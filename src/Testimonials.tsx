import { useRef, useEffect, useState } from "react";
import entries from "./testimonials.json";

type Review = {
  name: string;
  note?: string;
  text: string;
  rating?: number;
  avatar?: string;
};

const preview =
  import.meta.env?.DEV && new URLSearchParams(location.search).has("testimoni");
const reviews: Review[] = preview
  ? [
      "Pengalaman memilih ukuran udang dan berat kemasan untuk menu katering.",
      "Cerita pelanggan saat menerima salmon dan memeriksa kondisi kemasannya.",
      "Pengalaman memesan ikan untuk stok dapur keluarga selama seminggu.",
      "Kesan saat berkonsultasi mengenai harga untuk pembelian grosir.",
      "Cerita tentang persiapan menu restoran dengan bahan dari Yora.",
      "Pengalaman memilih potongan ayam dan menentukan jumlah pesanan.",
      "Kesan pelanggan tentang pengiriman ke wilayah Jabodetabek.",
      "Cerita pelanggan saat memesan kembali produk pilihannya.",
    ].map((text, i) => ({
      text,
      name: "Pelanggan " + String.fromCharCode(65 + i),
      note: ["Katering", "Restoran", "Rumah tangga", "Reseller"][i % 4],
      rating: 5,
    }))
  : entries;

export function Testimonials() {
  const track = useRef<HTMLDivElement>(null);
  const [scrollable, setScrollable] = useState(false);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setScrollable(el.scrollWidth > el.clientWidth + 1);
    const observer = new ResizeObserver(update);
    observer.observe(el);
    if (el.clientWidth > 720)
      el.scrollTo({
        left: (el.scrollWidth - el.clientWidth) / 2,
        behavior: "instant",
      });
    return () => observer.disconnect();
  }, []);
  if (!reviews.length) return null;
  const split =
    reviews.length >= 4 ? Math.ceil(reviews.length / 2) : reviews.length;
  function move(dir: number) {
    const el = track.current;
    if (!el) return;
    const step = el.querySelector("li")!.offsetWidth + 20;
    const end = el.scrollWidth - el.clientWidth;
    el.scrollLeft =
      dir === 1 && el.scrollLeft >= end - 1
        ? 0
        : dir === -1 && el.scrollLeft <= 1
          ? end
          : el.scrollLeft + dir * step;
  }
  return (
    <section className="voices" id="testimoni" aria-labelledby="voices-title">
      <div className="voices-label">
        Testimoni{preview ? " · Pratinjau data contoh" : ""}
      </div>
      <h2 id="voices-title">
        Cerita pelanggan <em>Yora Fresh Food</em>
      </h2>
      <div
        className="voices-track"
        ref={track}
        tabIndex={0}
        role="region"
        aria-label="Ulasan pelanggan"
      >
        {[reviews.slice(0, split), reviews.slice(split)].map(
          (row, i) =>
            row.length > 0 && (
              <ul key={i}>
                {row.map(({ name, rating, text, avatar, note }, j) => (
                  <li key={j}>
                    {rating &&
                    Number.isInteger(rating) &&
                    rating >= 1 &&
                    rating <= 5 ? (
                      <div
                        className="stars"
                        role="img"
                        aria-label={rating + " dari 5 bintang"}
                      >
                        {"★".repeat(rating)}
                        {"☆".repeat(5 - rating)}
                      </div>
                    ) : null}
                    <blockquote>{text}</blockquote>
                    <div className="reviewer">
                      {avatar ? (
                        <img src={avatar} alt="" />
                      ) : (
                        <span aria-hidden="true">
                          {name
                            .trim()
                            .split(/\s+/)
                            .slice(0, 2)
                            .map((word) => word[0])
                            .join("")
                            .toUpperCase()}
                        </span>
                      )}
                      <div>
                        <b>{name}</b>
                        <small>{note}</small>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            ),
        )}
      </div>
      {scrollable && (
        <div className="voices-nav">
          <button aria-label="Testimoni sebelumnya" onClick={() => move(-1)}>
            ←
          </button>
          <button aria-label="Testimoni berikutnya" onClick={() => move(1)}>
            →
          </button>
        </div>
      )}
    </section>
  );
}
