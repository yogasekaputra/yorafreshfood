import { useState, useEffect } from "react";

import { Fish, ChefHat, CookingPot, ArrowRight } from "lucide-react";
import { posts, categories } from "./posts";
import { Article } from "./Article";
const icons = { Fish, ChefHat, CookingPot };
export function Blog({ slug }) {
  const [active, setActive] = useState(categories[0]);
  useEffect(() => {
    function sync() {
      setActive(
        categories.find((c) => c.id === location.hash.slice(1)) ||
          categories[0],
      );
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  if (slug) return <Article post={posts.find((p) => p.slug === slug)} />;
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <h1 className="font-extrabold text-navy text-3xl sm:text-5xl tracking-tight">
        Blog Yora Fresh Food
      </h1>
      <p className="section-description">
        Temukan resep, tips dapur, dan panduan memilih bahan untuk keluarga
        maupun usaha kuliner.
      </p>
      <nav aria-label="Kategori blog" className="flex flex-wrap gap-2 mb-6">
        {categories.map((c) => (
          <a
            key={c.id}
            href={"#" + c.id}
            aria-current={active.id === c.id ? "true" : undefined}
            className={
              "rounded-xl px-3 sm:px-4 py-2.5 font-semibold text-sm " +
              (active.id === c.id
                ? "bg-navy text-white"
                : "bg-aqua-soft text-navy hover:bg-aqua/30")
            }
          >
            {c.title}
          </a>
        ))}
      </nav>
      <div className="grid lg:grid-cols-3 gap-5">
        {posts
          .filter((p) => p.category.id === active.id)
          .map(({ slug, title, intro, icon, time }) => {
            const Icon = icons[icon];
            return (
              <article
                key={slug}
                className="rounded-2xl border border-aqua-soft bg-white text-sm leading-relaxed hover:border-coral"
              >
                <a
                  href={"/blog/" + slug + "/"}
                  className="flex flex-col h-full p-6"
                >
                  {Icon && (
                    <div className="flex gap-3 items-center text-muted mb-4">
                      <Icon className="text-coral" size={28} />
                      {time} menit &middot; 2 porsi
                    </div>
                  )}
                  <h2 className="text-xl font-extrabold text-navy mb-4">
                    {title}
                  </h2>
                  {intro && <p className="mb-4">{intro}</p>}
                  <span className="flex justify-between items-center border-t border-aqua-soft mt-auto pt-4 font-bold text-navy">
                    {Icon ? "Lihat resep" : "Baca artikel"}
                    <ArrowRight size={18} />
                  </span>
                </a>
              </article>
            );
          })}
      </div>
    </section>
  );
}
