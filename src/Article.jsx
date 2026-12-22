import { ArrowLeft, ArrowRight } from "lucide-react";
export function Article({ post }) {
  const { category, title, ingredients, steps, ingredient, time, body, intro } =
    post;
  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8 py-10 sm:py-16 leading-relaxed text-body">
      <a
        href={"/blog/#" + category.id}
        className="inline-flex items-center gap-2 font-semibold text-navy hover:text-coral"
      >
        <ArrowLeft size={18} />
        {category.title}
      </a>
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-navy mt-6 mb-5">
        {title}
      </h1>
      {ingredients ? (
        <>
          <p className="text-muted">{time} menit &middot; 2 porsi</p>
          <h2 className="text-xl font-bold text-navy mt-8 mb-3">Bahan</h2>
          <ul className="list-disc pl-5 space-y-2">
            {ingredients.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <h2 className="text-xl font-bold text-navy mt-8 mb-3">
            Cara memasak
          </h2>
          <ol className="list-decimal pl-5 space-y-4">
            {steps.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ol>
          <a
            className="inline-flex items-center gap-2 text-coral font-bold mt-8"
            href={"/katalog/?kategori=" + encodeURIComponent(ingredient)}
          >
            Lihat {ingredient} di katalog <ArrowRight size={16} />
          </a>
        </>
      ) : (
        <>
          <p className="text-lg text-muted mb-6">{intro}</p>
          {body.map((line) => (
            <p key={line} className="mt-5">
              {line}
            </p>
          ))}
        </>
      )}
    </article>
  );
}
