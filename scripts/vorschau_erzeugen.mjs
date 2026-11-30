// Erzeugt web/vorschau.png aus web/vorschau.html (1200 × 630 Pixel).
//   node scripts/vorschau_erzeugen.mjs
// Braucht Playwright mit Chromium (kein Bestandteil des Repos): npm install playwright
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const pfad = (name) => fileURLToPath(new URL(`../web/${name}`, import.meta.url));

const browser = await chromium.launch();
const seite = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await seite.goto(`file://${pfad("vorschau.html")}`);
await seite.screenshot({ path: pfad("vorschau.png") });
await browser.close();
console.log("web/vorschau.png erzeugt");
