// One-off helper: keep image paths only for the "Beverage Packaging"
// category (rewriting them to /images/beveragePackagingProducts/<slug>.jpg)
// and comment out the image: line for every product in every other category.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const catalogPath = path.join(here, "..", "lib", "catalog.ts");
const lines = fs.readFileSync(catalogPath, "utf8").split("\n");

const CATEGORY_NAME_RE = /^    name: "([^"]+)",\s*$/;
const PRODUCT_IMAGE_RE = /^        image: "\/images\/products\/([^"]+)",\s*$/;
const KEEP_CATEGORY = "Beverage Packaging";
const NEW_FOLDER = "beveragePackagingProducts";

let currentCategory = null;
let rewritten = 0;
let commented = 0;

const out = lines.map((line) => {
  const catMatch = line.match(CATEGORY_NAME_RE);
  if (catMatch) currentCategory = catMatch[1];

  const imgMatch = line.match(PRODUCT_IMAGE_RE);
  if (imgMatch) {
    const filename = imgMatch[1];
    if (currentCategory === KEEP_CATEGORY) {
      rewritten++;
      return `        image: "/images/${NEW_FOLDER}/${filename}",`;
    }
    commented++;
    return `        // image: "/images/products/${filename}",`;
  }

  return line;
});

fs.writeFileSync(catalogPath, out.join("\n"));
console.log(`Rewrote ${rewritten} Beverage Packaging paths; commented ${commented} others.`);
