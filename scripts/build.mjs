import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const dist = join(root, "dist");

const include = [
  "index.html",
  "styles.css",
  "script.js",
  "favicon.svg",
  "favicon-32.png",
  "apple-touch-icon.png",
  "og.jpg",
  "robots.txt",
  "sitemap.xml",
  "CNAME",
  "assets",
  "fonts",
  "public",
];

// Gallery visibility. The gallery section and its nav link sit in index.html between
// <!-- gallery:start --> and <!-- gallery:end --> markers.
// Set SHOW_GALLERY = false to hide the gallery (the markup stays in the source);
// set it to true to show it again.
const SHOW_GALLERY = true;
const galleryBlock = /[ \t]*<!--\s*gallery:start[\s\S]*?gallery:end\s*-->\n?/g;

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

for (const name of include) {
  cpSync(join(root, name), join(dist, name), { recursive: true });
}

if (!SHOW_GALLERY) {
  const indexPath = join(dist, "index.html");
  const source = readFileSync(indexPath, "utf8");
  const stripped = source.replace(galleryBlock, "");
  if (stripped === source) {
    console.error("Gallery markers not found; check index.html.");
    process.exit(1);
  }
  if (/gallery/i.test(stripped)) {
    console.error("Gallery reference still present in dist/index.html.");
    process.exit(1);
  }
  writeFileSync(indexPath, stripped);
}

const phonePattern = /(?:\+?1[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{4}|\btel:|\bphone\b/i;

function walk(dir) {
  const files = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) files.push(...walk(path));
    else files.push(path);
  }
  return files;
}

const textFiles = walk(dist).filter((file) => /\.(html|css|js|txt|xml|svg|json)$/i.test(file));
for (const file of textFiles) {
  const text = readFileSync(file, "utf8");
  if (phonePattern.test(text)) {
    console.error("Phone-like contact found in", file);
    process.exit(1);
  }
}

const html = readFileSync(join(dist, "index.html"), "utf8");
if (!html.includes("mailto:office@builttogetherllc.com")) {
  console.error("Quote contact email is missing.");
  process.exit(1);
}

console.log("Built static site in dist/");
