import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/inter/index.css";
import { hydrateRoot, createRoot } from "react-dom/client";
import { Page } from "./Page";
const root = document.getElementById("root");
async function start() {
  const initial = document.getElementById("catalog-data");
  const catalogPage = root.dataset.page === "catalog";
  const get = async (path) => {
    const r = await fetch("/api/" + path);
    if (!r.ok) throw Error();
    return r.json();
  };
  const props = initial
    ? JSON.parse(initial.textContent)
    : {
        products: await get("catalog"),
        feedback: catalogPage ? null : await get("testimonials"),
      };
  const app = <Page {...props} catalogPage={catalogPage} />;
  if (initial) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
start().catch(() => {
  root.textContent = "Katalog belum dapat dimuat. Silakan muat ulang.";
});
