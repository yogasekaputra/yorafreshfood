import { posts } from "../src/posts.js";
export const articles = new Map(posts.map((post) => [post.slug, post]));
export function articleTemplate(html, post) {
  const escape = (text) =>
    text
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  return html
    .replace(
      'data-page="blog"',
      'data-page="blog" data-slug="' + post.slug + '"',
    )
    .replace(
      /<title>.*?<\/title>/,
      () => "<title>" + escape(post.title) + " | Yora Fresh Food</title>",
    )
    .replace(
      /name="description" content="[^"]*"/,
      () =>
        'name="description" content="' +
        escape(
          post.intro ||
            post.title +
              " untuk 2 porsi dalam " +
              post.time +
              " menit. Lihat bahan dan langkah memasak.",
        ) +
        '"',
    );
}
