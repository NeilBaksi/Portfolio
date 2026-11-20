// Build-time pre-render of the homepage.
// Run after `vite build` and `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.
// Renders <App /> to HTML and saves it inside dist/index.html's #root, so
// crawlers that don't run JavaScript can read the page. React then hydrates it.
import { readFile, writeFile, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");
const indexPath = path.join(root, "dist", "index.html");

const { render } = await import(pathToFileURL(ssrEntry).href);
const html = render();

const template = await readFile(indexPath, "utf8");
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error(`prerender: ${placeholder} not found in dist/index.html`);
}
await writeFile(indexPath, template.replace(placeholder, `<div id="root">${html}</div>`));
await rm(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log(`prerender: wrote ${html.length} bytes of HTML into dist/index.html`);
