import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const container = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The saved HTML is the desktop layout (see MainContainer). Hydrate it on
// desktop widths; on narrower screens render from scratch, as before.
if (container.hasChildNodes() && window.innerWidth > 1024) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
