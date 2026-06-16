// One-off helper: inserts `image: "/images/products/<slug>.jpg",` after the
// `emoji:` field of every product object in lib/catalog.ts. Idempotent —
// running it twice will not duplicate the field.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const catalogPath = path.join(here, "..", "lib", "catalog.ts");
const lines = fs.readFileSync(catalogPath, "utf8").split("\n");

const SLUG_RE = /^        slug: "([^"]+)",\s*$/;
const EMOJI_RE = /^        emoji: "[^"]+",\s*$/;
const PRODUCT_CLOSE_RE = /^      \},?\s*$/;
const IMAGE_RE = /^        image: "[^"]+",\s*$/;

let currentSlug = null;
let added = 0;
const out = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  out.push(line);

  const slugMatch = line.match(SLUG_RE);
  if (slugMatch) currentSlug = slugMatch[1];

  if (
    EMOJI_RE.test(line) &&
    currentSlug &&
    lines[i + 1] &&
    PRODUCT_CLOSE_RE.test(lines[i + 1]) &&
    !IMAGE_RE.test(lines[i + 1])
  ) {
    out.push(`        image: "/images/products/${currentSlug}.jpg",`);
    added++;
    currentSlug = null;
  }
}

fs.writeFileSync(catalogPath, out.join("\n"));
console.log(`Inserted ${added} image fields.`);
