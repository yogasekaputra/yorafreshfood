import { renderToString } from "react-dom/server";
import { Page } from "../src/Page";
export function render(template, products, catalogPage, feedback) {
  const json = JSON.stringify({ products, feedback }).replaceAll(
    "<",
    "\\u003c",
  );
  const content = renderToString(
    <Page
      slug={template.match(/data-slug="([^"]+)"/)?.[1]}
      blogPage={template.includes('data-page="blog"')}
      feedback={feedback}
      products={products}
      catalogPage={catalogPage}
    />,
  );
  return template.replace(
    "</div>",
    () =>
      content +
      '</div><script type="application/json" id="catalog-data">' +
      json +
      "</script>",
  );
}
