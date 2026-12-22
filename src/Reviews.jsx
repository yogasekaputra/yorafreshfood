import { Carousel } from "./Carousel";
import { Star, ArrowUpRight } from "lucide-react";

export function Reviews({ feedback, products, open }) {
  if (!feedback) return null;
  const { distribution, total } = feedback;
  const reviews = feedback.reviews
    .map((r) => ({
      ...r,
      product: products.find((p) => p.id === r.product_id),
    }))
    .filter((r) => r.product)
    .slice(0, 10);
  if (!reviews.length) return null;
  const average =
    Object.entries(distribution).reduce(
      (n, [s, count]) => n + Number(s) * count,
      0,
    ) / total;
  return (
    <section id="testimoni" className="bg-[#f8fafb] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy tracking-tight">
              Ulasan pelanggan
            </h2>
            <p className="section-description">
              Pengalaman pembeli yang memberi lima bintang di Shopee.
            </p>
          </div>
          {total > 0 && (
            <div className="inline-flex gap-2 items-center text-sm text-navy">
              <Star size={16} fill="currentColor" className="text-coral" />
              <strong>
                {average.toFixed(2).replace(".", ",")}/5
              </strong> dari {total.toLocaleString("id-ID")} penilaian
              Shopee{" "}
            </div>
          )}
        </div>
        <Carousel id="review-rail" label="Ulasan" delay={5400}>
          {reviews.map((r) => (
            <article
              key={r.id}
              className="review-card snap-start shrink-0 bg-white rounded-2xl border border-aqua-soft shadow-sm flex flex-col p-4 sm:p-5"
            >
              <div className="flex justify-between items-center gap-2 text-xs text-muted">
                <span
                  className="flex gap-1 text-coral"
                  aria-label={r.rating + " dari 5 bintang"}
                >
                  {Array.from({ length: r.rating }, (_, i) => (
                    <Star fill="currentColor" key={i} size={16} />
                  ))}
                </span>
                <time dateTime={r.date}>
                  {new Date(r.date).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </div>
              <blockquote className="text-navy font-medium my-4 leading-relaxed whitespace-pre-line break-words flex-1">
                “{r.comment}
                {r.truncated ? "\u2026" : ""}”
              </blockquote>
              {r.truncated && (
                <small className="text-muted mb-3">Cuplikan ulasan</small>
              )}
              <button
                onClick={() => open(r.product)}
                className="border-t border-aqua-soft pt-4 flex gap-3 items-center text-left text-navy hover:text-coral"
              >
                <img
                  loading="lazy"
                  className="w-12 h-12 rounded-lg object-contain"
                  src={r.product.thumb}
                  alt=""
                />
                <span className="flex-1 text-sm font-bold">
                  {r.product.title}
                </span>
                <ArrowUpRight size={17} />
              </button>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
