import { useState } from "react";
const sections = ["Detail Produk", "Cara Simpan", "Pengiriman"];
export function ProductInfo({ item, variant }) {
  const [active, setActive] = useState(0);
  const parts = (item.description || item.original).split(
    /\n(?=(?:Jam Operasional|Ketentuan Pengiriman|Cara (?:Penyimpanan|Simpan)|Pengiriman\s*:))/i,
  );
  const storage = parts.find((part) =>
    /^Cara (Penyimpanan|Simpan)/i.test(part),
  );
  const delivery = parts
    .filter((part) =>
      /^(Jam Operasional|Ketentuan Pengiriman|Pengiriman)/i.test(part),
    )
    .join("\n");
  return (
    <div>
      <div className="flex gap-4 sm:gap-6 border-b border-aqua-soft text-xs sm:text-sm font-bold">
        {sections.map((label, i) => (
          <button
            key={label}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className={
              "py-3 border-b-2 " +
              (active === i
                ? "text-navy border-coral"
                : "text-muted border-transparent hover:text-navy")
            }
          >
            {label}
          </button>
        ))}
      </div>
      <div
        className="py-4 text-sm leading-relaxed text-body min-h-28 max-h-48 overflow-y-auto whitespace-pre-line break-words"
        tabIndex={0}
      >
        {active === 0 &&
          (item.id === 29978044232 ? (
            <ul className="space-y-1">
              <li>
                ✓ <b>Isi</b> ±45–50 ekor per 500 g atau ±90–100 ekor per kg
              </li>
              <li>
                ✓ <b>Kemasan</b> Thinwall per ±500 g
              </li>
              <li>
                ✓ <b>Kondisi</b> Fresh frozen
              </li>
            </ul>
          ) : (
            parts[0].trim()
          ))}
        {active === 1 &&
          (storage?.replace(/^Cara (Penyimpanan|Simpan)\s*:?\s*/i, "") ||
            "Ikuti petunjuk penyimpanan pada kemasan. Tanyakan cara penyimpanan produk ini kepada admin jika petunjuk belum tersedia.")}
        {active === 2 && (
          <>
            {variant.weight > 0 && (
              <p className="font-semibold mb-2">
                Berat pengiriman {variant.weight} g
              </p>
            )}
            {delivery && <p className="mb-2">{delivery}</p>}
            Pilih jasa pengiriman atau ambil sendiri saat memesan. Admin akan
            mengonfirmasi ketersediaan, jadwal, dan biaya melalui WhatsApp.
          </>
        )}
      </div>
    </div>
  );
}
