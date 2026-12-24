import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { reviews } from "../reviews.mjs";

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

// Reviews: the list in reviews.mjs is rendered into dist/index.html in place of
// the <!-- reviews:list --> marker.
const facebookMark = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.5 21.95v-7.93h2.66l.4-3.1H13.5V9.04c0-.9.25-1.51 1.54-1.51h1.64V4.76c-.28-.04-1.26-.12-2.39-.12-2.36 0-3.98 1.44-3.98 4.09v2.19H7.64v3.1h2.67v7.93h3.19z"/></svg>';
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

if (!Array.isArray(reviews) || reviews.length === 0 || reviews.some((r) => !r.reviewer || !r.text)) {
  console.error("reviews.mjs must export a non-empty list of reviews with reviewer and text.");
  process.exit(1);
}

const reviewsHtml = reviews.map((r) => [
  '          <li class="review-item">',
  '            <figure class="review-card">',
  '              <p class="review-recommend">' + facebookMark + '<span>Recommends Built Together LLC</span></p>',
  '              <blockquote class="review-text"><p>' + esc(r.text) + '</p></blockquote>',
  '              <figcaption class="review-by">',
  '                <cite>' + esc(r.reviewer) + '</cite>',
  r.source ? '                <span class="review-source">' + esc(r.source) + '</span>' : null,
  '              </figcaption>',
  '            </figure>',
  '          </li>',
].filter((line) => line !== null).join("\n")).join("\n");

{
  const indexPath = join(dist, "index.html");
  const source = readFileSync(indexPath, "utf8");
  if (!source.includes("<!-- reviews:list -->")) {
    console.error("Reviews marker not found; check index.html.");
    process.exit(1);
  }
  writeFileSync(indexPath, source.replace("<!-- reviews:list -->", () => reviewsHtml.trim()));
}

const facebookPageUrl = "facebook.com/people/Built-Together-LLC/61594385579100";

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
  // The Facebook page ID is a long number, not a phone number; ignore that exact URL only.
  const scanned = text.split(facebookPageUrl).join("");
  if (phonePattern.test(scanned)) {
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
