import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/inter/index.css";
import "./style.css";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
const root = document.getElementById("root")!;
const app = <App catalogPage={root.dataset.page === "catalog"} />;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
