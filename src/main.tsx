import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

/* one family for both scripts: weight + the "sharp" axis for headings */
import "@fontsource-variable/geologica/shrp.css";

import "./styles/global.css";
import App from "./App";
import { initHit } from "./lib/hit";

initHit();

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

/* build output carries the prerendered page (scripts/prerender.mjs); vite dev has nothing to hydrate */
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
